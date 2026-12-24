import { ImageResponse } from "next/og";
import { fromPrice } from "@/lib/seo";

// Social share card (WhatsApp, Facebook, iMessage...). Generated at build time, no external fonts.
export const alt = "Quick Mobile Euro Lube: mobile oil changes at your door in Westchester, NY";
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
          padding: "72px 80px",
          color: "white",
          background: "linear-gradient(135deg, #0a1f44 0%, #12306b 55%, #1d4fd8 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 10, color: "#7dd3fc", fontWeight: 700 }}>QUICK</div>
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -1 }}>Mobile Euro Lube</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>Oil changes</div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, color: "#7dd3fc" }}>at your door.</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#cbd5e1" }}>BMW · Mercedes · Audi · VW · Porsche</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#e2e8f0" }}>
          {`Westchester, NY · From $${fromPrice} · Free waterless wash`}
        </div>
      </div>
    ),
    size,
  );
}
