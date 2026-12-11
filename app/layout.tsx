import type { Metadata, Viewport } from "next";
import "./globals.css";
import SocialFloatingMenu from "@/components/SocialFloatingMenu";
import SeoSchema from "@/components/SeoSchema";
import FestiveOverlay from "@/components/FestiveOverlay";


export const metadata: Metadata = {
  title: {
    default: "K.M Sounds Pro Audio Solutions",
    template: "%s | K.M Sounds Pro Audio Solutions",
  },

  other: {
    google: "notranslate",
  },

  manifest: "/manifest.json",

  description:
    "K.M Sounds Pro Audio Solutions - Premier manufacturer and supplier of Pro Audio Equipment in Sri Lanka. SRX & RCF Box, Subwoofer Bins, Tops, Amplifiers, Mixers, DJ Lights, Stands, Mic & Pro Cables.",
  keywords: [
    // Brand & Location
    "K.M Sounds Pro Audio Solutions",
    "Km Sounds",
    "K.M SOUNDS",
    "Audio Store Hanwella",
    "Music Shop Colombo",
    "DJ Store Sri Lanka",
    "Pro Audio Sri Lanka",

    // Speaker Box & Cabinets
    "Speaker Cabinets",
    "Speaker Box Sri Lanka",
    "Buffel",
    "Bin",
    "Top",
    "Bass Bin",
    "Subwoofer Enclosures",
    "18mm Malaysian Plywood Cabinets",
    "SRX 715",
    "SRX 718",
    "SRX 725",
    "RCF Speaker Box",

    // Speaker Sizes & Component Brands
    "18 inch speaker model",
    "15 inch speaker model",
    "12 inch speaker model",
    "10 inch speaker model",
    "8 inch speaker model",
    "RCF",
    "B&C",
    "JBL",
    "Eminence",
    "PD",
    "Hice",
    "Backplate",
    "Hice cones",

    // Electronics & Gear
    "Pro audio",
    "Sound item",
    "Pro Audio Equipment",
    "Sounds",
    "Amplifier",
    "Power Amplifiers",
    "Mixers",
    "Crossovers",
    "Digital Crossover",
    "Equalizer",
    "Effect Machine",

    // Accessories & Hardware
    "Light Stands",
    "T Bar",
    "Dj equipment",
    "Lights",
    "Pro Audio Cables",
    "Mic",
    "Mic stands",
    "Amp Rack",
    "Sound System Accessories Sri Lanka",
  ],
  authors: [{ name: "K.M Sounds Pro Audio Solutions" }],
  openGraph: {
    title: "K.M Sounds Pro Audio Solutions | Feel the Power, Hear the Quality",
    description:
      "High-Performance Speaker Boxes, RCF Bins & Tops, Power Amps, DJ Equipment & Pro Audio Accessories in Sri Lanka.",
    url: "https://kmsounds.com",
    siteName: "K.M Sounds Pro Audio Solutions",
    images: [
      {
        url: "https://kmsounds.com/og-main/og-main.jpeg",
        width: 1200,
        height: 630,
        alt: "K.M Sounds Pro Audio Solutions Equipment",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "K.M Sounds Pro Audio Solutions",
    description:
      "High-Performance Speaker Boxes, RCF Bins & Tops, Power Amps, DJ Equipment & Pro Audio Accessories in Sri Lanka.",
    images: ["https://kmsounds.com/og-main/og-main.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <SeoSchema />
      </head>
      <body className="antialiased bg-slate-950 text-slate-100 selection:bg-cyan-500">
        {children}
        <SocialFloatingMenu />
        <FestiveOverlay/>
      </body>
    </html>
  );
}