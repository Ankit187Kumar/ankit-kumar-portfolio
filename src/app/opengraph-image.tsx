import { ImageResponse } from "next/og";

export const alt = "Ankit Chaudhary — AR/VR Engineer & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "90px",
          background: "linear-gradient(135deg, #07080b 0%, #0f172a 60%, #07080b 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(ellipse 60% 60% at 20% 20%, rgba(61,99,209,0.25) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 90% 90%, rgba(124,58,237,0.2) 0%, transparent 60%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#4ade80",
            }}
          />
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 4, textTransform: "uppercase" }}>
            Open to opportunities
          </span>
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: -2,
            lineHeight: 1,
          }}
        >
          Ankit Chaudhary
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 40,
            color: "rgba(255,255,255,0.8)",
            fontWeight: 400,
          }}
        >
          AR/VR Engineer &amp; Full-Stack Developer
        </div>
      </div>
    ),
    { ...size }
  );
}
