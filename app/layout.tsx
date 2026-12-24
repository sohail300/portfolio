import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import localFont from "next/font/local";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const satoshi = localFont({
  src: [
    { path: "../fonts/Satoshi-Variable.CFg-z2ne.woff2", style: "normal" },
    { path: "../fonts/Satoshi-VariableItalic.DjwFspxr.woff2", style: "italic" },
  ],
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sohail_posts",
    creator: "@sohail_posts",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfaf2" },
    { media: "(prefers-color-scheme: dark)", color: "#18202a" },
  ],
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en-IN",
    url: SITE_URL,
    author: { "@type": "Person", name: SITE_NAME },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    jobTitle: "Web, App & GenAI Developer",
    url: SITE_URL,
    worksFor: { "@type": "Organization", name: "Synexis AI" },
    sameAs: [
      "https://twitter.com/sohail_posts",
      "https://www.linkedin.com/in/sohailcodes/",
      "https://github.com/sohail300",
    ],
    description: SITE_DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Camora",
    url: "https://www.getcamora.in",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Android, Windows 11, Ubuntu",
    description: "Use an Android phone as a webcam on Windows 11 and Ubuntu, over USB or Wi-Fi.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AgencyTrack",
    url: "https://www.agencytrack.site",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    description: "Client, project, invoice and payment management for freelancers and small agencies.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
  },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-home-motion="true"
      className={`${satoshi.variable} ${caveat.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
