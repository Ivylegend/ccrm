import type { Metadata } from "next";
import { Comic_Neue, Balsamiq_Sans } from "next/font/google";
import "./globals.css";

const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-comic-neue",
});
const balsamiqSans = Balsamiq_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-balsamiq-sans",
});

const siteName = "Children's Creative Resource Ministry";
const description = "Teaching and equipping children for Christ";

export const metadata: Metadata = {
  // Link previews need an absolute image URL (see app/opengraph-image.png).
  metadataBase: new URL("https://ccrm.pages.dev"),
  title: siteName,
  description,
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${comicNeue.variable} ${balsamiqSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
