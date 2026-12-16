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
          background: "radial-gradient(circle at 50% 38%, #FFFDF9 0%, #FAF6EE 58%, #EFE5D3 100%)",
          color: "#2B1D12",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle Warm Editorial Frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            borderRadius: "32px",
            border: "2px solid rgba(213, 196, 166, 0.7)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "32px",
            borderRadius: "24px",
            border: "1px solid rgba(46, 59, 43, 0.14)",
            display: "flex",
          }}
        />

        {/* Center Safe Zone (clean in both WhatsApp 1:1 crop and 1200x630 wide cards) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            width: "560px",
            gap: "24px",
          }}
        >
          {/* Elevated Warm-White Logo Frame */}
          {logoDataUrl && (
            <div
              style={{
                display: "flex",
                padding: "14px",
                borderRadius: "46px",
                background: "#FFFFFF",
                border: "2px solid #E2D5BE",
                boxShadow: "0 20px 50px rgba(59, 40, 24, 0.12)",
              }}
            >
              <img
                src={logoDataUrl}
                width={250}
                height={250}
                style={{
                  borderRadius: "34px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* Crisp High-Contrast Typography */}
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
                fontSize: "64px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#2B1D12",
                lineHeight: 1.05,
              }}
            >
              ShubDeep Labs
            </div>

            <div
              style={{
                display: "flex",
                padding: "10px 28px",
                borderRadius: "999px",
                background: "#CFE3D2",
                border: "1.5px solid #2E3B2B",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#2E3B2B",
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
