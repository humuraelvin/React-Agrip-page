import { ImageResponse } from "next/og";

export const alt = "Zou — A new way to invest in agriculture";
export const size = { width: 1200, height: 630 };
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
          background: "linear-gradient(180deg, #f4f0e3 0%, #e9e2cc 100%)",
          padding: 72,
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#173324",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 22, height: 22, borderRadius: "0 22px 0 22px", background: "#b9d96a" }} />
          </div>
          <div style={{ fontSize: 40, color: "#173324", fontWeight: 600 }}>Zou</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, color: "#173324", maxWidth: 900 }}>
            A new way to invest in agriculture
          </div>
          <div style={{ fontSize: 30, color: "#4a5a4f", maxWidth: 820 }}>
            Reserve a farm share, back a harvest and grow with the people who grow your food.
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -260,
            width: 720,
            height: 720,
            borderRadius: 999,
            background: "#4f7a3a",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            bottom: -420,
            width: 760,
            height: 760,
            borderRadius: 999,
            background: "#173324",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
