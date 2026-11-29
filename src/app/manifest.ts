import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/business";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS_INFO.name,
    short_name: BUSINESS_INFO.shortName,
    description: `${BUSINESS_INFO.tagline} Wholesale bolts, nuts & fasteners in ${BUSINESS_INFO.city}.`,
    start_url: "/en",
    display: "standalone",
    background_color: "#F7F9FC",
    theme_color: "#0B1F3A",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png"
      }
    ]
  };
}
