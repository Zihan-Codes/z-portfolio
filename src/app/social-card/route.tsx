import { ImageResponse } from "next/og";
import { personal } from "@/content/personal";

export function GET() {
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", padding: 64, alignItems: "stretch",
      background: "#101318", color: "#f5f5f5", fontFamily: "sans-serif",
    }}>
      <div style={{
        display: "flex", flex: 1, flexDirection: "column", justifyContent: "center",
        gap: 24, padding: 64, border: "2px solid #355b4b", borderRadius: 24, background: "#172d26",
      }}>
        <div style={{ display: "flex", color: "#a4eac0", fontSize: 26 }}>{personal.location}</div>
        <div style={{ display: "flex", fontSize: 90, fontWeight: 700, letterSpacing: -4 }}>{personal.name}</div>
        <div style={{ display: "flex", fontSize: 36 }}>{personal.role}</div>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
