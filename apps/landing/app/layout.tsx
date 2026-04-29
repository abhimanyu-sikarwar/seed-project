import type { Metadata } from "next";
import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Cabinet Grotesk is the display + body face on every page (including the
// hero H1 that drives LCP). Keep the next/font default `preload: true` so
// the font lands in the critical path with a <link rel="preload">.
//
// The variable axis is intentionally narrowed: only 400 (default) and 500
// (`font-medium` on CTAs) are referenced. Narrowing the @font-face descriptor
// does not shrink the font file itself — the variable .ttf is still served
// as one file — but it prevents the browser from synthesising weights we
// never use, and prevents a future regression where someone adds
// `font-bold` expecting it to "just work".
const cabinet = localFont({
  src: "./fonts/CabinetGrotesk-Variable.ttf",
  variable: "--font-cabinet",
  display: "swap",
  weight: "400 500",
});

// JetBrains Mono is only used for tiny eyebrow / metadata labels. No
// above-the-fold text depends on it. Drop it from the preload list so the
// browser doesn't fight Cabinet for early bandwidth, and load only the two
// weights we actually render.
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  weight: ["400", "500"],
});

const SITE_URL = "https://mcharge.in";
const SITE_NAME = "mcharge";
const DEFAULT_TITLE =
  "mcharge — a rounds companion for the handwritten-case-sheet era";
const DEFAULT_DESCRIPTION =
  "An AI rounds companion for doctors who work from handwritten case sheets. Photograph the parcha, get a teacher-style formulation. Early access for gastroenterology.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s · mcharge",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Karya Labs", url: SITE_URL }],
  creator: "Karya Labs",
  publisher: "Karya Labs",
  keywords: [
    "rounds companion",
    "AI for doctors",
    "case sheet OCR",
    "clinical workflow India",
    "DPDP",
    "gastroenterology rounds",
    "teaching formulation",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "mcharge — a rounds companion for the handwritten-case-sheet era",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  category: "Healthcare",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Karya Labs",
    url: SITE_URL,
    logo: `${SITE_URL}/opengraph-image`,
    sameAs: [SITE_URL],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Data Protection Officer",
        email: "dpo@mcharge.in",
        areaServed: "IN",
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hi@mcharge.in",
        areaServed: "IN",
        availableLanguage: ["en"],
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "MedicalApplication",
    operatingSystem: "Web, iPadOS",
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: "Karya Labs",
      url: SITE_URL,
    },
    offers: {
      "@type": "Offer",
      price: "499",
      priceCurrency: "INR",
      category: "subscription",
      availability: "https://schema.org/PreOrder",
    },
    audience: {
      "@type": "MedicalAudience",
      audienceType: "Clinician",
      geographicArea: {
        "@type": "Country",
        name: "India",
      },
    },
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cabinet.variable} ${jetbrains.variable}`}>
      <body className="font-body bg-paper text-ink">
        <div className="min-h-screen grid-paper relative">
          <div className="noise-overlay" />
          {children}
        </div>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
