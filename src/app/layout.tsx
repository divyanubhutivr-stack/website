import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource-variable/inter";
import "@fontsource/eczar/600.css";
import "@fontsource/eczar/700.css";
import "./globals.css";
import { AlertBar, Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Divyanubhuti — Spiritual & Heritage Experiences in VR, Domes & 3D",
    template: "%s · Divyanubhuti",
  },
  description:
    "Divyanubhuti brings holy places and ancient stories to life through VR Experience Centers, Immersive Domes and 3D Projection. 32 centres across 9 states. Franchise from ₹2 Lakh.",
  icons: { icon: "/brand/icon.png", apple: "/brand/icon.png" },
  openGraph: { type: "website", siteName: "Divyanubhuti", images: ["/brand/logo-full.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the bottom action bar sit clear of the iPhone home indicator
  themeColor: "#FBF7F2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <AlertBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
