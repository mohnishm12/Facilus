import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
} from "@/lib/seo";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsappFloat } from "@/components/layout/whatsapp-float";
import { JsonLd } from "@/components/seo/json-ld";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — ${siteConfig.shortDescription}`,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "facility management Bengaluru",
    "integrated facility management",
    "housekeeping services",
    "STP WTP management",
    "security services",
    "facility management company",
    "ISO 41001 facility management",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.shortDescription}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@FacilusFMS",
  },
};

export const viewport: Viewport = {
  themeColor: "#163a2e",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${fraunces.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-dvh bg-cream">
        <JsonLd
          schema={[
            organizationSchema(),
            websiteSchema(),
            localBusinessSchema(),
          ]}
        />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-forest px-4 py-2 text-sm font-medium text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsappFloat />
      </body>
    </html>
  );
}
