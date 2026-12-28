import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import NewsList from "@/components/NewsList";
import PhotoGrid from "@/components/PhotoGrid";
import { getNews } from "@/lib/news";
import { pageMeta, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getNews().map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return getNews().find((post) => post.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const post = await find(props);
  return pageMeta({
    title: `${post.title} | CCRM News`,
    description: post.summary,
    path: `/news/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
    publishedTime: post.date,
  });
}

export default async function NewsPostPage(props: Props) {
  const post = await find(props);
  const others = getNews().filter((other) => other.slug !== post.slug).slice(0, 3);
  return (
    <>
      <Breadcrumbs parent={{ label: "News", href: "/news" }} current={{ label: post.title, href: `/news/${post.slug}` }} />
      <article className="wrap pb-16 pt-8 md:pb-24">
        <header className="max-w-4xl">
          <h1 className="text-4xl text-ccrm-blue md:text-6xl">{post.title}</h1>
          <p className="mt-4 text-xl">{post.dateText}</p>
        </header>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <figure className="lg:sticky lg:top-32">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.imageAlt} fetchPriority="high" className="max-h-[640px] w-full rounded-[2rem] object-cover object-top" />
            {post.imageCaption && <figcaption className="mt-3 text-base">{post.imageCaption}</figcaption>}
          </figure>
          <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
        {post.photos.length > 0 && (
          <div className="mt-16">
            <h2 className="mb-6 text-3xl text-ccrm-blue">Photos</h2>
            <PhotoGrid photos={post.photos} />
          </div>
        )}
      </article>
      <section className="section bg-ccrm-mist">
        <div className="wrap">
          <h2 className="h-section mb-10">More news</h2>
          <NewsList posts={others} />
          <Link href="/news" className="btn btn-line mt-10 text-ccrm-blue">Read all news</Link>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          image: [siteUrl + post.image],
          mainEntityOfPage: `${siteUrl}/news/${post.slug}`,
          author: { "@id": `${siteUrl}/#organization` },
          publisher: { "@id": `${siteUrl}/#organization` },
        }}
      />
    </>
  );
}
