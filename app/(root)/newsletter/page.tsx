import Image from "next/image";
import News1 from "@/public/news1.jpg";
import News2 from "@/public/news2.jpg";
import News3 from "@/public/news3.jpg";
import News4 from "@/public/news4.jpg";
import PageHeader from "@/components/PageHeader";
import NewsletterSignup from "@/components/NewsletterSignup";
import InvolvementWays from "@/components/InvolvementWays";
import AccountDetails from "@/components/AccountDetails";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Newsletter | Children's Creative Resource Ministry",
  description:
    "Read the CCRM newsletter with reports and photos from our camps, game outreaches, Easter and Christmas events, and ask for future updates by email.",
  path: "/newsletter",
});

const pages = [News1, News2, News3, News4];

export default function Newsletter() {
  return (
    <>
      <PageHeader
        tone="green"
        title="Newsletter"
        subtitle="Get the latest updates from the ministry."
        image="/web/christmas-outreach/9.webp"
        imageAlt="CCRM leaders showing a nativity picture at an outdoor outreach"
        focus="center 25%"
      />
      <section className="section">
        <div className="wrap">
          <h2 className="h-section">Read the newsletter</h2>
          <p className="mt-4 text-xl">Select a page to open it full size.</p>
          <ul className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {pages.map((page, i) => (
              <li key={page.src}>
                <a href={page.src} target="_blank" rel="noopener" className="block text-center font-display font-medium text-ccrm-blue hover:underline">
                  <Image src={page} alt="" className="mb-3 w-full rounded-xl border-2 border-ccrm-mist" />
                  Page {i + 1}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NewsletterSignup />
      <div id="support">
        <InvolvementWays />
      </div>
      <AccountDetails />
    </>
  );
}
