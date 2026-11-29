import type { Metadata } from "next";
import localFont from "next/font/local";
import { BUSINESS_INFO } from "@/data/business";
import "./globals.css";

const inter = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-inter",
  display: "swap"
});

const manrope = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2",
      weight: "700",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/manrope/files/manrope-latin-800-normal.woff2",
      weight: "800",
      style: "normal"
    }
  ],
  variable: "--font-manrope",
  display: "swap"
});

const notoTelugu = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-400-normal.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-600-normal.woff2",
      weight: "600",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-700-normal.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-telugu",
  display: "swap"
});

const notoDevanagari = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-400-normal.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-600-normal.woff2",
      weight: "600",
      style: "normal"
    },
    {
      path: "../../node_modules/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-700-normal.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-devanagari",
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://durgamalleswaraenterprises.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS_INFO.name} | Authorised TVS Fastener Stockist – ${BUSINESS_INFO.city}`,
    template: `%s | ${BUSINESS_INFO.name}`
  },
  description: `${BUSINESS_INFO.name} (formerly ${BUSINESS_INFO.formerName}, est. ${BUSINESS_INFO.establishedYear}). Authorised TVS Stockist in ${BUSINESS_INFO.city} for industrial bolts, nuts, washers, studs, screws and anchor bolts.`,
  keywords: [
    "TVS bolts nuts Vijayawada",
    "fasteners Vijayawada",
    "Durgamalleswara Enterprises",
    "hex bolts nuts washers Vijayawada"
  ],
  openGraph: {
    title: `${BUSINESS_INFO.name} – ${BUSINESS_INFO.city}`,
    description: BUSINESS_INFO.tagline,
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const hardwareStoreJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: BUSINESS_INFO.name,
    description: `Industrial bolts, nuts and fasteners in ${BUSINESS_INFO.city}. Authorised Stockist for TVS bolts and nuts. Formerly ${BUSINESS_INFO.formerName}, established ${BUSINESS_INFO.establishedYear}.`,
    foundingDate: String(BUSINESS_INFO.establishedYear),
    telephone: [`+91-${BUSINESS_INFO.phones.primary}`, `+91-${BUSINESS_INFO.phones.secondary}`],
    email: BUSINESS_INFO.email,
    openingHours: "Mo-Su 09:30-20:00",
    address: {
      "@type": "PostalAddress",
      ...(BUSINESS_INFO.address ? { streetAddress: BUSINESS_INFO.address } : {}),
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.state,
      addressCountry: "IN"
    }
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${notoTelugu.variable} ${notoDevanagari.variable}`}
    >
      <body className="font-sans antialiased bg-surface text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hardwareStoreJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
