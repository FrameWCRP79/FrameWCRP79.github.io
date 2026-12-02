import type { Metadata, Viewport } from "next";
// Fonts are self-hosted from npm (@fontsource) so the build never depends on reaching Google Fonts.
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans-thai/400.css";
import "@fontsource/ibm-plex-sans-thai/600.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

const description = "Frontend Developer in Bangkok · React, Next.js, TypeScript · Portfolio & resume (TH/EN)";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live address (e.g. https://frame.vercel.app) so link previews use the right image URL.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Watcharaporn Pradidtaen — Frontend Developer",
  description,
  openGraph: {
    title: "Watcharaporn Pradidtaen — Frontend Developer",
    description,
    images: ["/og.png"],
    type: "profile",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
