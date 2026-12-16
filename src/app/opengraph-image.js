import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "ShubDeep Labs — Custom Software, Web Apps & AI Solutions";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  let logoDataUrl = null;
  try {
    const logoBuffer = await readFile(join(process.cwd(), "public", "logo.jpg"));
    logoDataUrl = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;
  } catch {
    logoDataUrl = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #FFFDF8 0%, #FFF1D0 55%, #FDE0A6 100%)",
          color: "#1F140B",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Warm Golden Outer Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            borderRadius: "32px",
            border: "3px solid rgba(180, 120, 30, 0.35)",
            display: "flex",
          }}
        />

        {/* Center Safe Zone (optimized for both 1:1 WhatsApp crop & 1200x630 wide cards) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            width: "580px",
            gap: "20px",
          }}
        >
          {/* Bright White Elevated Logo Frame */}
          {logoDataUrl && (
            <div
              style={{
                display: "flex",
                padding: "12px",
                borderRadius: "44px",
                background: "#FFFFFF",
                border: "3px solid #E6C88A",
                boxShadow: "0 18px 45px rgba(120, 72, 12, 0.16)",
              }}
            >
              <img
                src={logoDataUrl}
                width={260}
                height={260}
                style={{
                  borderRadius: "34px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* High-Contrast Bold Typography */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                fontSize: "72px",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#1F140B",
                lineHeight: 1.0,
              }}
            >
              ShubDeep Labs
            </div>

            <div
              style={{
                display: "flex",
                padding: "10px 32px",
                borderRadius: "999px",
                background: "#1B4332",
                fontSize: "28px",
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#FFFFFF",
              }}
            >
              WEB • AI • SAAS
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
