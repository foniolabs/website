import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

import { GoogleAnalytics } from "./components/analytics/GoogleAnalytics";
import { DraftModeBanner } from "./components/sanity/DraftModeBanner";
import { OrganizationJsonLd } from "./components/seo/JsonLd";
import "./globals.css";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.foniolabs.xyz"
).replace(/\/+$/, "");

const DESCRIPTION =
  "Fonio Labs is a Nigerian software company and applied research studio. We build custom software, payments and AI systems for Nigerian organisations, and research AI and blockchain.";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fonio Labs",
    template: "%s · Fonio Labs",
  },
  description:
    DESCRIPTION,
  applicationName: "Fonio Labs",
  authors: [{ name: "Fonio Labs" }],
  openGraph: {
    type: "website",
    siteName: "Fonio Labs",
    url: SITE_URL,
    title: "Fonio Labs — Software, payments and applied AI research for Nigeria",
    description:
      DESCRIPTION,
    images: [
      {
        url: "/api/og?title=Fonio+Labs&subtitle=Software%2C+payments+and+applied+AI+research+for+Nigerian+organisations",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fonio Labs",
    description:
      DESCRIPTION,
    images: [
      "/api/og?title=Fonio+Labs&subtitle=Software%2C+payments+and+applied+AI+research+for+Nigerian+organisations",
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "48x48" },
      { url: "/logo.svg?v=3", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/apple-icon.png?v=3",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <OrganizationJsonLd />
        {children}
        {isDraftMode && (
          <>
            <DraftModeBanner />
            <VisualEditing />
          </>
        )}
      </body>
      {/* GA4 mounts only when siteSettings.ga4MeasurementId is set. The
          server component returns null otherwise — zero script tags load
          pre-configuration. Marketing flips this on by pasting the
          Measurement ID into Studio → Site Settings. */}
      <GoogleAnalytics />
    </html>
  );
}
