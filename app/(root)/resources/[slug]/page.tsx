import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import { featuredResources, formatPrice, resourcePhones } from "@/constants";
import JsonLd from "@/components/JsonLd";
import { pageMeta, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => featuredResources.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return featuredResources.find((resource) => resource.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const resource = await find(props);
  return pageMeta({
    ...resource.seo,
    path: `/resources/${resource.slug}`,
    image: resource.image.src,
    imageAlt: resource.title,
  });
}

export default async function ResourcePage(props: Props) {
  const resource = await find(props);
  const others = featuredResources
    .filter((other) => other.slug !== resource.slug)
    .sort((a, b) => Number(!!b.isNewRelease === !!resource.isNewRelease) - Number(!!a.isNewRelease === !!resource.isNewRelease))
    .slice(0, 4);
  return (
    <>
      <Breadcrumbs parent={{ label: "Resources", href: "/resources" }} current={{ label: resource.title, href: `/resources/${resource.slug}` }} />
      <article className="wrap grid items-start gap-10 pb-16 pt-8 md:pb-24 lg:grid-cols-2 lg:gap-16">
        <a
          href={resource.image.src}
          target="_blank"
          rel="noopener"
          aria-label={`Open the ${resource.title} picture full size`}
          className="block rounded-[2rem] bg-ccrm-mist p-6 sm:p-10 lg:sticky lg:top-32"
        >
          <Image src={resource.image} alt={`Preview of ${resource.title}`} priority className="mx-auto max-h-[760px] w-auto max-w-full object-contain" />
        </a>
        <div>
          <p>{resource.type}</p>
          <h1 className="text-4xl text-ccrm-blue md:text-5xl">{resource.title}</h1>
          {resource.price && (
            <p className="mt-3 font-display text-3xl font-semibold text-ccrm-green">{formatPrice(resource.price)}</p>
          )}
          <p className="mt-5 text-xl">{resource.description.title}</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-ccrm-red">
            {resource.description.body.map((text) => <li key={text}>{text}</li>)}
          </ul>
          <h2 className="mt-10 text-3xl text-ccrm-blue">What&apos;s inside</h2>
          <p className="mt-4">{resource.details}</p>
          {resource.contents.length > 0 && (
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-ccrm-red">
              {resource.contents.map((text) => <li key={text}>{text}</li>)}
            </ul>
          )}
          <div className="on-dark mt-10 rounded-[2rem] bg-ccrm-blue p-7 text-white sm:p-9">
            <h2 className="text-2xl">Order this resource</h2>
            <p className="mt-2">
              {resource.isNewRelease ? "Hard copies are available for purchase. " : ""}
              {resource.price ? `${formatPrice(resource.price)} each. Call or message us on WhatsApp to order.` : "Call us to ask about price and delivery."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {resourcePhones.map((phone) => (
                <a key={phone.href} href={phone.href} className="btn btn-sun">{phone.label}</a>
              ))}
              {resource.price && (
                <a
                  href={`https://wa.me/2347084925570?text=${encodeURIComponent(`Hello CCRM, I would like to order the ${resource.title} game.`)}`}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-white"
                >
                  Order on WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
      {resource.price && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${resource.title} ${resource.type}`,
            description: resource.seo.description,
            image: siteUrl + resource.image.src,
            brand: { "@type": "Brand", name: "CCRM" },
            offers: {
              "@type": "Offer",
              price: resource.price,
              priceCurrency: "NGN",
              url: `${siteUrl}/resources/${resource.slug}`,
              seller: { "@id": `${siteUrl}/#organization` },
            },
          }}
        />
      )}

      <section className="section bg-ccrm-mist">
        <div className="wrap">
          <h2 className="h-section">Other resources</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/resources/${other.slug}`} className="group block">
                  <div className="flex h-52 items-center justify-center rounded-3xl bg-white p-4 md:h-64">
                    <Image src={other.image} alt="" className="h-full w-full object-contain" />
                  </div>
                  <h3 className="mt-4 text-xl text-ccrm-blue underline-offset-4 group-hover:underline">{other.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction
        title="Request our resources catalog"
        text="Send us a message to receive a complete catalog of our available materials."
      >
        <Link href="/contact" className="btn btn-brand">Request catalog</Link>
      </CallToAction>
    </>
  );
}
