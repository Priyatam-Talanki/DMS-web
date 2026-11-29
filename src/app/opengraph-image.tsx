import { ImageResponse } from "next/og";
import { BUSINESS_INFO } from "@/data/business";

export const dynamic = "force-static";
export const alt = `${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const badgeText = `Authorised TVS Stockist – ${BUSINESS_INFO.city}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #050E1D 0%, #0B1F3A 55%, #1E467A 100%)",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "28px"
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#E86A17",
              color: "#FFFFFF",
              padding: "10px 24px",
              borderRadius: "999px",
              fontSize: 24,
              fontWeight: 800
            }}
          >
            {badgeText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.12,
            marginBottom: "20px"
          }}
        >
          {BUSINESS_INFO.name}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 700,
            color: "#FCD34D",
            marginBottom: "24px"
          }}
        >
          {BUSINESS_INFO.tagline}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#CBD5E1"
          }}
        >
          Wholesale Hex Bolts · Nuts · Washers · Studs · Screws · Anchor Bolts
        </div>
      </div>
    ),
    { ...size }
  );
}
