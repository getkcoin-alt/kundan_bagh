import type { Metadata, Viewport } from "next";
import { Header, MobileActions } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({title:"Kundan Bagh | The Dining Courtyard, Falna",description:"Discover Kundan Bagh — The Dining Courtyard in Falna, Rajasthan. Explore our story, find menu updates and plan your visit."}),
  icons: {
    icon: "/images/kundan-bagh-logo.webp",
    apple: "/images/kundan-bagh-logo.webp",
  },
};
export const viewport: Viewport = {width:"device-width",initialScale:1,themeColor:"#142416"};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head><link rel="preload" href="/fonts/cormorant-garamond-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head>
      <body><a className="skip-link" href="#main-content">Skip to content</a><Header/>{children}<Footer/><MobileActions/><Analytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} gtmId={process.env.NEXT_PUBLIC_GTM_ID}/></body>
    </html>
  );
}
