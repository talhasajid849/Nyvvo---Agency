import { ImageResponse } from "next/og"

export const ogImageSize = { width: 1200, height: 630 }
export const ogImageContentType = "image/png"

export function renderOgImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#010714",
          backgroundImage:
            "radial-gradient(circle at 25% 20%, rgba(47,128,255,0.35), transparent 55%), radial-gradient(circle at 80% 85%, rgba(47,128,255,0.2), transparent 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#2F80FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 40, fontWeight: 800 }}>N</span>
          </div>
          <span style={{ color: "white", fontSize: 52, fontWeight: 800 }}>Nyvvo</span>
        </div>
        <div
          style={{
            display: "flex",
            color: "white",
            fontSize: 60,
            fontWeight: 800,
            textAlign: "center",
            maxWidth: 920,
            lineHeight: 1.15,
            padding: "0 40px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            color: "#A8BCE0",
            fontSize: 28,
            marginTop: 28,
            textAlign: "center",
            maxWidth: 820,
            padding: "0 40px",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { ...ogImageSize }
  )
}
