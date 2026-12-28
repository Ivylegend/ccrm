import type { Metadata } from "next";
import { Figtree, Fredoka } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { organizationLd, siteName, siteUrl } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "Teaching and equipping children for Christ",
  // Keep the staging site out of search results.
  ...(process.env.CF_PAGES_BRANCH === "staging" && {
    robots: { index: false, follow: false },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NG">
      <body
        className={`${display.variable} ${body.variable}`}
      >
        {children}
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
