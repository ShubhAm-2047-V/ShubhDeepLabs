import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "ShubDeep Labs — Global Software Development & Custom AI Solutions";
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
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #1E281C 0%, #2E3B2B 55%, #3B2818 100%)",
          color: "#FAF6EE",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            {logoDataUrl && (
              <img
                src={logoDataUrl}
                width={64}
                height={64}
                style={{
                  borderRadius: "16px",
                  border: "2px solid #CFE3D2",
                  objectFit: "cover",
                }}
              />
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "-0.02em", color: "#FAF6EE" }}>
                ShubDeep Labs
              </span>
              <span style={{ fontSize: "15px", fontWeight: 600, color: "#CFE3D2", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Software Engineering & AI Studio
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(207, 227, 210, 0.14)",
              border: "1px solid rgba(207, 227, 210, 0.4)",
              color: "#CFE3D2",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            Global Delivery • 24/7 SLA
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Custom Web Apps, Enterprise SaaS &amp; AI Solutions
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#E5DEC9",
              fontWeight: 500,
            }}
          >
            High-performance Next.js platforms, RAG AI agents, mobile apps, and scalable cloud systems with 100% source code ownership.
          </div>
        </div>

        {/* Bottom Feature Pills & Domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(250, 246, 238, 0.18)", paddingTop: "24px" }}>
          <div style={{ display: "flex", gap: "12px" }}>
            {["Next.js & React", "Custom AI & RAG", "Mobile Apps", "Zero Lock-In"].map((tag) => (
              <div
                key={tag}
                style={{
                  padding: "8px 16px",
                  borderRadius: "10px",
                  background: "rgba(250, 246, 238, 0.1)",
                  border: "1px solid rgba(250, 246, 238, 0.2)",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#FAF6EE",
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div style={{ fontSize: "20px", fontWeight: 700, color: "#CFE3D2" }}>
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

