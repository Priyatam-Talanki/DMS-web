import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1F3A",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "3px solid #E86A17",
          color: "#FFFFFF",
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "-0.02em"
        }}
      >
        DME
      </div>
    ),
    { ...size }
  );
}
