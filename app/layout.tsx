import type { Metadata } from "next";
import { Figtree, Fredoka } from "next/font/google";
import "./globals.css";

// Fredoka echoes the rounded lettering in the logo.
const display = Fredoka({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
});

const siteName = "Children's Creative Resource Ministry";
const description = "Teaching and equipping children for Christ";

export const metadata: Metadata = {
  // Link previews need an absolute image URL (see app/opengraph-image.png).
  metadataBase: new URL("https://ccrm.com.ng"),
  title: siteName,
  description,
  // Keep the staging site out of search results.
  ...(process.env.CF_PAGES_BRANCH === "staging" && {
    robots: { index: false, follow: false },
  }),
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
        className={`${display.variable} ${body.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
