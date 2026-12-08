import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { BRAND } from "@/data/wings";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${BRAND.name}: A startup community built in wings`,
  description:
    "Talk shop, show what you shipped, and meet co-founders inside one startup community split into focused wings.",
  icons: {
    icon: BRAND.faviconPath,
    apple: BRAND.faviconPath,
  },
  openGraph: {
    title: `${BRAND.name}: A startup community built in wings`,
    description:
      "Startup discussions, project showcases, teammate matching, and local chapters under FoundrWing.",
    images: [BRAND.ogPath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
