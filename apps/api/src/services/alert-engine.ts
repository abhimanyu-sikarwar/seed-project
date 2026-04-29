import { FlowAlert } from '../models/options/FlowAlert';
import { ChainSummary, IChainSummaryDocument } from '../models/options/ChainSummary';
import { IDeltaResult, NSEOptionChainResponse, NSEStrikeData, AlertSeverity, SignalType } from '../types/options';
import { FLOW_CONFIG } from '../config/flow';
import { logger } from '../utils/logger';

// S2-5: Max pain calculator
// For each candidate strike S:
//   totalLoss = sum over all CE: max(0, S - ceStrike) * ceOI
//             + sum over all PE: max(0, peStrike - S) * peOI
// Return strike with minimum totalLoss; 0 if no OI data
export function computeMaxPain(strikes: NSEStrikeData[]): number {
  if (strikes.length === 0) return 0;

  const candidateStrikes = strikes.map(s => s.strikePrice);

  let minLoss = Infinity;
  let maxPainStrike = 0;

  for (const candidate of candidateStrikes) {
    let totalLoss = 0;

    for (const s of strikes) {
      const ceOi = s.CE?.openInterest ?? 0;
      const peOi = s.PE?.openInterest ?? 0;
      totalLoss += Math.max(0, candidate - s.strikePrice) * ceOi;
      totalLoss += Math.max(0, s.strikePrice - candidate) * peOi;
    }

    if (totalLoss < minLoss) {
      minLoss = totalLoss;
      maxPainStrike = candidate;
    }
  }

  return minLoss === Infinity ? 0 : maxPainStrike;
}

// S2-2: Alert generator
// For each flagged delta, creates a FlowAlert document and returns saved docs
export async function checkAlerts(
  symbol: string,
  deltas: IDeltaResult[],
  _chain: NSEOptionChainResponse
): Promise<import('../models/options/FlowAlert').IFlowAlertDocument[]> {
  const config = FLOW_CONFIG;
  const alerts: {
    timestamp: Date;
    underlying: string;
    expiry?: Date;
    strike?: number;
    optionType?: 'CE' | 'PE';
    alertType: SignalType;
    severity: AlertSeverity;
    message: string;
    value?: number;
    threshold?: number;
  }[] = [];

  for (const delta of deltas) {
    if (!delta.signalType) continue;

    const label = `${symbol} ${delta.strike}${delta.optionType}`;

    if (delta.signalType === 'VOLUME_SPIKE') {
      // Get avg volume rate for message (approximate from delta data)
      const avgVol = delta.volumePerMin > 0
        ? Math.round(delta.volumePerMin / Math.max(config.thresholds.volumeSpikeMultiplier, 1))
        : 0;
      const severity: AlertSeverity =
        delta.volumePerMin > avgVol * 5 ? 'CRITICAL' : 'WARNING';
      const contractsInInterval = Math.round(delta.volumeDelta);
      const intervalSec = delta.pollIntervalSec;
      alerts.push({
        timestamp:  delta.timestamp,
        underlying: symbol,
        expiry:     delta.expiry,
        strike:     delta.strike,
        optionType: delta.optionType,
        alertType:  'VOLUME_SPIKE',
        severity,
        message:    `${label}: ${contractsInInterval} contracts in ${intervalSec}s (${Math.round(delta.volumePerMin)}/min, normal: ${Math.round(avgVol)}/min)`,
        value:      delta.volumePerMin,
        threshold:  avgVol * config.thresholds.volumeSpikeMultiplier,
      });
    } else if (delta.signalType === 'OI_BUILDUP') {
      const severity: AlertSeverity = delta.oiDelta > 5000 ? 'CRITICAL' : 'WARNING';
      alerts.push({
        timestamp:  delta.timestamp,
        underlying: symbol,
        expiry:     delta.expiry,
        strike:     delta.strike,
        optionType: delta.optionType,
        alertType:  'OI_BUILDUP',
        severity,
        message:    `${label}: +${delta.oiDelta} OI (new positions opened)`,
        value:      delta.oiDelta,
        threshold:  config.thresholds.oiBuildupMin,
      });
    } else if (delta.signalType === 'OI_UNWIND') {
      const severity: AlertSeverity = Math.abs(delta.oiDelta) > 5000 ? 'CRITICAL' : 'WARNING';
      alerts.push({
        timestamp:  delta.timestamp,
        underlying: symbol,
        expiry:     delta.expiry,
        strike:     delta.strike,
        optionType: delta.optionType,
        alertType:  'OI_UNWIND',
        severity,
        message:    `${label}: ${delta.oiDelta} OI (positions closed)`,
        value:      delta.oiDelta,
        threshold:  config.thresholds.oiUnwindMin,
      });
    } else if (delta.signalType === 'IV_SPIKE') {
      const severity: AlertSeverity = 'INFO';
      alerts.push({
        timestamp:  delta.timestamp,
        underlying: symbol,
        expiry:     delta.expiry,
        strike:     delta.strike,
        optionType: delta.optionType,
        alertType:  'IV_SPIKE',
        severity,
        message:    `${label}: IV spiked by ${Math.abs(delta.ivDelta).toFixed(1)}% (now ${delta.iv.toFixed(1)}%)`,
        value:      delta.ivDelta,
        threshold:  config.thresholds.ivSpikeMin,
      });
    } else if (delta.signalType === 'BUY_PRESSURE') {
      const severity: AlertSeverity = 'WARNING';
      alerts.push({
        timestamp:  delta.timestamp,
        underlying: symbol,
        expiry:     delta.expiry,
        strike:     delta.strike,
        optionType: delta.optionType,
        alertType:  'BUY_PRESSURE',
        severity,
        message:    `${label}: Buy pressure (ratio: ${delta.buySellRatio.toFixed(1)}x, qty: ${delta.buyQty})`,
        value:      delta.buySellRatio,
        threshold:  config.thresholds.buySellRatioThreshold,
      });
    }
  }

  if (alerts.length > 0) {
    try {
      const saved = await FlowAlert.insertMany(alerts, { ordered: false });
      logger.info(`${symbol}: ${alerts.length} alerts generated`);
      return saved as unknown as import('../models/options/FlowAlert').IFlowAlertDocument[];
    } catch (err) {
      logger.error('Failed to store alerts', { symbol, error: err instanceof Error ? err.message : err });
      return [];
    }
  }
  return [];
}

// S2-3: PCR shift detection
export async function detectPcrShift(
  symbol: string,
  currentPcr: number,
  prevSummary?: IChainSummaryDocument
): Promise<void> {
  if (!prevSummary) return;

  const pcrDelta = currentPcr - prevSummary.pcrOi;

  if (Math.abs(pcrDelta) <= FLOW_CONFIG.thresholds.pcrShiftMin) return;

  const direction = pcrDelta > 0 ? 'bullish' : 'bearish';

  try {
    await FlowAlert.create({
      timestamp:  new Date(),
      underlying: symbol,
      alertType:  'PCR_SHIFT',
      severity:   'WARNING' as AlertSeverity,
      message:    `${symbol}: PCR shifted by ${pcrDelta.toFixed(2)} (${direction}) — now ${currentPcr.toFixed(2)}`,
      value:      pcrDelta,
      threshold:  FLOW_CONFIG.thresholds.pcrShiftMin,
    });
  } catch (err) {
    logger.error('Failed to store PCR shift alert', { symbol, error: err instanceof Error ? err.message : err });
    return;
  }

  logger.info(`${symbol}: PCR shift alert generated (delta: ${pcrDelta.toFixed(2)}, ${direction})`);
}

// S2-4: Compute chain summary
export async function computeChainSummary(
  symbol: string,
  chain: NSEOptionChainResponse,
  expiry?: Date,
  prevSummary?: IChainSummaryDocument
): Promise<IChainSummaryDocument> {
  const filtered = chain.filtered;

  // Aggregate from filtered CE/PE totals
  const ceTotalOi  = filtered.CE.totOI;
  const peTotalOi  = filtered.PE.totOI;
  const ceTotalVol = filtered.CE.totVol;
  const peTotalVol = filtered.PE.totVol;

  const pcrOi  = peTotalOi  / Math.max(ceTotalOi,  1);
  const pcrVol = peTotalVol / Math.max(ceTotalVol, 1);

  // Use all strike data for max pain calculation
  const strikes = chain.records.data;
  const maxPainStrike = computeMaxPain(strikes);

  // Determine expiry: use provided, or nearest from chain
  const resolvedExpiry: Date = expiry ??
    (chain.records.expiryDates.length > 0
      ? new Date(chain.records.expiryDates[0])
      : new Date());

  // Compute deltas from prevSummary
  const pcrOiDelta = prevSummary ? pcrOi - prevSummary.pcrOi       : 0;
  const ceOiDelta  = prevSummary ? ceTotalOi  - prevSummary.ceTotalOi  : 0;
  const peOiDelta  = prevSummary ? peTotalOi  - prevSummary.peTotalOi  : 0;
  const ceVolDelta = prevSummary ? ceTotalVol - prevSummary.ceTotalVol : 0;
  const peVolDelta = prevSummary ? peTotalVol - prevSummary.peTotalVol : 0;

  const underlyingPrice = chain.records.underlyingValue;
  const totalOi     = ceTotalOi + peTotalOi;
  const totalVolume = ceTotalVol + peTotalVol;

  let summaryDoc: IChainSummaryDocument;
  try {
    summaryDoc = await ChainSummary.create({
      timestamp:  new Date(),
      underlying: symbol,
      underlyingPrice,
      expiry:     resolvedExpiry,
      ceTotalOi, peTotalOi, ceTotalVol, peTotalVol,
      pcrOi, pcrVol, maxPainStrike,
      totalOi, totalVolume,
      pcrOiDelta, ceOiDelta, peOiDelta, ceVolDelta, peVolDelta,
    });
  } catch (err) {
    logger.error('Failed to store chain summary', { symbol, error: err instanceof Error ? err.message : err });
    throw err;
  }

  logger.info(`${symbol}: Chain summary stored (PCR: ${pcrOi.toFixed(2)}, MaxPain: ${maxPainStrike})`);

  // S2-3: Also detect PCR shift
  await detectPcrShift(symbol, pcrOi, prevSummary);

  return summaryDoc;
}
