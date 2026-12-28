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
  const posts = getNews();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];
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
        <div className="wrap space-y-16">
          {years.map((year) => (
            <div key={year}>
              <h2 className="h-section mb-8">{year}</h2>
              <NewsList posts={posts.filter((post) => post.date.startsWith(year))} />
            </div>
          ))}
        </div>
      </section>
      <NewsletterSignup />
    </>
  );
}
