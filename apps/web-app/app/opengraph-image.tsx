import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "mcharge — a rounds companion for the handwritten-case-sheet era";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F5F1E8";
const INK = "#1A1A1A";
const CORAL = "#E85A4F";
const SAND = "#E0D8C5";
const INK_60 = "#666666";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: PAPER,
          color: INK,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 16,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: INK_60,
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          }}
        >
          <div style={{ display: "flex" }}>// rounds companion</div>
          <div style={{ display: "flex" }}>early access</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 220,
              lineHeight: 1,
              letterSpacing: -6,
              fontWeight: 700,
            }}
          >
            <div style={{ display: "flex" }}>m</div>
            <div
              style={{
                display: "flex",
                color: CORAL,
                fontStyle: "italic",
                fontWeight: 600,
              }}
            >
              charge
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              lineHeight: 1.2,
              color: INK,
              maxWidth: 920,
              fontWeight: 500,
            }}
          >
            a rounds companion for the handwritten-case-sheet era.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${SAND}`,
            paddingTop: 24,
            fontSize: 16,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: INK_60,
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          }}
        >
          <div style={{ display: "flex" }}>mcharge.in</div>
          <div style={{ display: "flex" }}>
            DPDP-aligned · zero data retention
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
