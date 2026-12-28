import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sideplate | Your website on every table",
    template: "%s | Sideplate",
  },
  description:
    "Sideplate turns every restaurant table into a digital waiter: QR ordering, one bill per table, a kitchen display and one calm dashboard for the whole service.",
  icons: {
    icon: "/qr-logo.png",
    apple: "/qr-logo.png",
  },
  keywords: [
    "Sideplate",
    "QR ordering",
    "restaurant ordering",
    "table management",
    "kitchen display system",
    "restaurant dashboard",
    "Nigerian restaurants",
  ],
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
  category: "Restaurant software",
  authors: [{ name: "Sideplate" }],
  creator: "Sideplate",
  publisher: "Sideplate",
  applicationName: "Sideplate",
  openGraph: {
    title: "Sideplate | Your website on every table",
    description:
      "QR ordering, table service, kitchen operations and restaurant intelligence in one calm system.",
    url: site.url,
    siteName: "Sideplate",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sideplate: your website on every table",
    description:
      "QR ordering, one bill per table, a kitchen display and one calm dashboard for the whole service.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: "Sideplate",
      url: site.url,
      email: "hello@sideplate.online",
      description:
        "Sideplate turns every restaurant table into a digital waiter: QR ordering, one bill per table, a kitchen display and one dashboard for the whole service.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "NG",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: "Sideplate",
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      name: "Sideplate",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant ordering and kitchen management",
      operatingSystem: "Web browser",
      url: site.url,
      description:
        "QR menu and table ordering, one bill per table, a kitchen display, table management and QR codes for restaurants.",
      featureList: [
        "QR menu and ordering",
        "Table management",
        "One bill per table",
        "Kitchen display",
        "Menu management",
        "QR codes for every table",
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f2f2f2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
