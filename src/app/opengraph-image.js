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
          background: "radial-gradient(circle at 50% 42%, #243829 0%, #131B15 58%, #0B0F0C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle outer decorative border for wide 1200x630 cards */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            borderRadius: "28px",
            border: "1px solid rgba(207, 227, 210, 0.14)",
            display: "flex",
          }}
        />

        {/* Center Safe Zone (fits cleanly inside 630x630 WhatsApp square crop AND 1200x630 wide cards) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            width: "560px",
            gap: "22px",
          }}
        >
          {/* Large Centered Logo */}
          {logoDataUrl && (
            <div
              style={{
                display: "flex",
                padding: "8px",
                borderRadius: "42px",
                background: "linear-gradient(135deg, rgba(207, 227, 210, 0.45), rgba(213, 196, 166, 0.25))",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.55)",
              }}
            >
              <img
                src={logoDataUrl}
                width={220}
                height={220}
                style={{
                  borderRadius: "34px",
                  objectFit: "cover",
                }}
              />
            </div>
          )}

          {/* Brand Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                fontSize: "58px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#FAF6EE",
                lineHeight: 1.05,
              }}
            >
              ShubDeep Labs
            </div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#9FE3B0",
              }}
            >
              Web • AI • SaaS Engineering
            </div>
          </div>

          {/* Compact Pill */}
          <div
            style={{
              display: "flex",
              padding: "10px 26px",
              borderRadius: "999px",
              background: "rgba(250, 246, 238, 0.08)",
              border: "1px solid rgba(207, 227, 210, 0.28)",
              fontSize: "19px",
              fontWeight: 600,
              color: "#E5DEC9",
            }}
          >
            shubh-deep-labs.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
