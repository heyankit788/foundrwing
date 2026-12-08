import type { Metadata } from "next";
import { BRAND } from "@/data/wings";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
