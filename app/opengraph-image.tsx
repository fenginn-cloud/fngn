import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const runtime = "edge";
export const alt = `${site.brand} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// English copy on purpose: the edge default font has limited Turkish glyphs.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(700px 500px at 100% 0%, rgba(226,98,5,0.18), transparent 60%), #ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
          color: "#0b0b0b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: "#0b0b0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 13, height: 13, borderRadius: 999, background: "#E26205" }} />
          </div>
          <div style={{ display: "flex", fontSize: 32 }}>
            <span style={{ fontWeight: 700 }}>FNGN</span>
            <span style={{ marginLeft: 8, fontWeight: 300 }}>Digital</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            We turn your ideas into
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Digital Experiences
            <div style={{ marginLeft: 22, width: 90, height: 6, borderRadius: 3, background: "#E26205" }} />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#6b6b6b",
            fontSize: 24,
            borderTop: "1px solid rgba(11,11,11,0.12)",
            paddingTop: 24,
          }}
        >
          <span>{site.domain}</span>
          <span>Digital Advertising &amp; Design Agency · Sakarya</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
