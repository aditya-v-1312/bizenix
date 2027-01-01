import { ImageResponse } from "next/og";

export const alt = "BIZENIX — Intelligence for the Next Era of Business.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.22), transparent 50%), radial-gradient(circle at 15% 85%, rgba(124, 58, 237, 0.12), transparent 45%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="38"
              height="48"
              viewBox="0 0 64 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polygon points="18,4 46,4 60,26 42,26 32,12 22,26 4,26" fill="#8B5CF6" />
              <polygon points="28,28 48,28 58,40 48,52 28,52 38,40" fill="#A78BFA" />
              <polygon points="4,54 22,54 32,68 42,54 60,54 46,76 18,76" fill="#7C3AED" />
            </svg>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "0.14em",
              }}
            >
              BIZENIX
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#A1A1AA",
              letterSpacing: "0.12em",
            }}
          >
            bizenix.adityachandiramani.in
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Intelligence for the Next Era of Business.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#A1A1AA",
              letterSpacing: "0.01em",
            }}
          >
            Websites. AI. Automation. Intelligent Systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: "18px",
            color: "#A1A1AA",
          }}
        >
          <span style={{ color: "#FAFAFA" }}>01 BIZENIX Digital</span>
          <span>•</span>
          <span>02 BIZENIX Intelligence</span>
          <span>•</span>
          <span>03 Enterprise OS (Vision)</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
