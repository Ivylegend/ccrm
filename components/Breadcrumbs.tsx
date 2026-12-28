import Link from "next/link";
import { siteUrl } from "@/lib/seo";
import JsonLd from "./JsonLd";

interface BreadcrumbsProps {
  parent: { label: string; href: string };
  current: { label: string; href: string };
}

const Breadcrumbs = ({ parent, current }: BreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className="wrap pt-6 text-base">
    <ol className="flex flex-wrap gap-x-2">
      <li>
        <Link href="/" className="underline underline-offset-4">Home</Link>
        <span aria-hidden="true"> /</span>
      </li>
      <li>
        <Link href={parent.href} className="underline underline-offset-4">{parent.label}</Link>
        <span aria-hidden="true"> /</span>
      </li>
      <li aria-current="page">{current.label}</li>
    </ol>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ label: "Home", href: "" }, parent, current].map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.label,
          item: siteUrl + item.href,
        })),
      }}
    />
  </nav>
);

export default Breadcrumbs;
