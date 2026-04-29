import 'dotenv/config';
import { connectDatabase } from '../config/database';
import { startPoller } from '../services/option-poller';
import { OptionSnapshot } from '../models/options';
import { logger } from '../utils/logger';

// Quick smoke test: run poller for 2 minutes, check snapshots
async function main(): Promise<void> {
  process.env.FORCE_MARKET_OPEN = 'true';
  await connectDatabase();
  logger.info('Starting integration test...');

  startPoller();

  // Wait 75 seconds (enough for 2 poll cycles)
  await new Promise(r => setTimeout(r, 75_000));

  const count = await OptionSnapshot.countDocuments({ underlying: 'HDFCBANK' });
  logger.info(`HDFCBANK snapshots stored: ${count}`);

  if (count > 0) {
    const sample = await OptionSnapshot.findOne({ underlying: 'HDFCBANK' }).sort({ timestamp: -1 });
    logger.info('Sample snapshot:', JSON.stringify(sample, null, 2));
  }

  process.exit(count > 0 ? 0 : 1);
}

main().catch(err => { logger.error(err); process.exit(1); });
