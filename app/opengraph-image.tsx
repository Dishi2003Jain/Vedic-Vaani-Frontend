import { ImageResponse } from "next/og";

export const alt = "Vedic Vaani: free Gun Milan kundli matching";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg, #fdf1ea 0%, #f6c9ce 100%)", color: "#5a1627" }}>
        <div style={{ fontSize: 30, letterSpacing: 8, textTransform: "uppercase", color: "#a82a42" }}>Ancient wisdom. Modern insights.</div>
        <div style={{ fontSize: 130, fontWeight: 700, marginTop: 20 }}>Vedic Vaani</div>
        <div style={{ fontSize: 44, marginTop: 20, color: "#701a2e" }}>Free Gun Milan · 36-point kundli matching</div>
        <div style={{ fontSize: 34, marginTop: 40, color: "#8a1c33" }}>Doshas · Manglik · Reports in English and Hindi</div>
      </div>
    ),
    size,
  );
}
