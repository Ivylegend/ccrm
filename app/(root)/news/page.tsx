import PageHeader from "@/components/PageHeader";
import NewsList from "@/components/NewsList";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getNews } from "@/lib/news";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "News & Events | Children's Creative Resource Ministry, Ibadan",
  description:
    "Reports and photos from CCRM's children's camps, game outreaches, Christmas and Easter events, and Bible distribution in Ibadan, Nigeria.",
  path: "/news",
  image: "/web/christmas-outreach/8.webp",
  imageAlt: "CCRM volunteers standing together under the trees",
});

export default function News() {
  return (
    <>
      <PageHeader
        tone="ink"
        title="News and events"
        subtitle="What has been happening at our camps, clubs, and outreaches."
        image="/web/christmas-outreach/8.webp"
        imageAlt="CCRM volunteers standing together under the trees"
      />
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">All news</h2>
          <NewsList posts={getNews()} />
        </div>
      </section>
      <NewsletterSignup />
    </>
  );
}
