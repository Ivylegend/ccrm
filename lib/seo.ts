import type { Metadata } from "next";

export const siteUrl = "https://ccrm.com.ng";
export const siteName = "Children's Creative Resource Ministry";

interface PageMeta {
  title: string;
  description: string;
  /** Path of the page, e.g. "/about". */
  path: string;
  /** Link-preview image. Defaults to the logo. */
  image?: string;
  imageAlt?: string;
  /** Set for news posts. */
  publishedTime?: string;
}

/** Title, description, canonical address and link preview for one page. */
export function pageMeta({ title, description, path, image, imageAlt, publishedTime }: PageMeta): Metadata {
  const images = [{ url: image ?? "/opengraph-image.png", alt: imageAlt ?? `${siteName} (CCRM) logo` }];
  const og = { title, description, url: path, siteName, locale: "en_NG", images };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: publishedTime ? { ...og, type: "article", publishedTime } : { ...og, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: "CCRM",
      url: siteUrl,
      logo: `${siteUrl}/ccrm-logo.png`,
      image: `${siteUrl}/opengraph-image.png`,
      description:
        "A Christian missionary organisation in Ibadan, Nigeria, focused on the salvation and holistic development of children.",
      slogan: "Teaching and equipping children for Christ",
      foundingDate: "2022-07-23",
      founder: [
        { "@type": "Person", name: "Nick Icha" },
        { "@type": "Person", name: "Shola Icha" },
      ],
      email: "ccrmjuly2022@gmail.com",
      telephone: "+2347043454841",
      address: {
        "@type": "PostalAddress",
        streetAddress: "House 43, Road 5, Aho Agbeja Estate, Ajibode",
        addressLocality: "Ibadan",
        addressRegion: "Oyo State",
        addressCountry: "NG",
      },
      areaServed: "Nigeria",
      sameAs: ["https://www.facebook.com/share/1JUd8RDpPk/"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: "CCRM",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};
