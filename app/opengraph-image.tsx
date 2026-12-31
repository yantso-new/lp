import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "I’m Yaniv Tsoref. I plan, design and build digital products.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#f3f4f4",
        color: "#121313",
      }}
    >
      <div style={{ fontSize: 30 }}>yantso.com</div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1.04,
          letterSpacing: "-0.04em",
        }}
      >
        <span>I’m Yaniv Tsoref.</span>
        <span>I plan, design and build</span>
        <span>digital products.</span>
      </div>
    </div>,
    size,
  );
}
