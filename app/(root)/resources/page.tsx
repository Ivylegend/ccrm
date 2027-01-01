import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";
import { featuredResources, formatPrice, resourceCategories, resourcePhones } from "@/constants";
import { pageMeta } from "@/lib/seo";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const games = featuredResources.filter((r) => !r.isNewRelease);
const teaching = featuredResources.filter((r) => r.isNewRelease);

/** The flyers already show each game's name and price, so they are shown whole. */
const GameItem = ({ resource }: { resource: (typeof featuredResources)[number] }) => (
  <li>
    <Link href={`/resources/${resource.slug}`} className="group block">
      <Image
        src={resource.image}
        alt={`${resource.title} ${resource.type.toLowerCase()} flyer`}
        className="h-auto w-full rounded-2xl border-2 border-ccrm-mist sm:rounded-3xl"
      />
      <h3 className="mt-4 text-xl text-ccrm-blue underline-offset-4 group-hover:underline sm:text-2xl">{resource.title}</h3>
    </Link>
    <p>{resource.type}</p>
    {resource.price && <p className="font-display text-xl font-semibold">{formatPrice(resource.price)}</p>}
  </li>
);

const ResourceItem = ({ resource }: { resource: (typeof featuredResources)[number] }) => (
  <li>
    <Link href={`/resources/${resource.slug}`} className="group block">
      <div className="flex h-80 items-center justify-center rounded-3xl bg-ccrm-mist p-5">
        <Image src={resource.image} alt={`${resource.title} preview`} className="h-full w-full object-contain" />
      </div>
      <p className="mt-5">{resource.type}</p>
      <h3 className="text-2xl text-ccrm-blue underline-offset-4 group-hover:underline">{resource.title}</h3>
    </Link>
    <p className="mt-2">{resource.description.title}</p>
  </li>
);

export const metadata = pageMeta({
  title: "Children's Ministry Resources in Nigeria: Bible Games, Flashcards & Manuals | CCRM",
  description:
    "Bible board games, card games, flashcards, gospel tracts and teacher's manuals for Sunday school, children's church and Bible clubs. Order from CCRM Nigeria.",
  path: "/resources",
  image: "/web/bible-games.webp",
  imageAlt: "Bible board games and card games from CCRM",
});

const Resources = () => (
  <>
    <PageHeader
      tone="red"
      title="Creative resources for children's ministry"
      subtitle="Engaging, biblically-sound materials to support children's spiritual development."
      image="/web/training/dad-train.webp"
      imageAlt="Two trainers presenting a Bible board game"
      focus="30% center"
    />

    <section className="section">
      <div className="wrap">
        <h2 className="h-section">Resources that inspire and educate</h2>
        <p className="mt-4 max-w-3xl text-xl">
          CCRM develops a wide range of creative, biblically-sound resources
          designed to make children&apos;s faith education engaging and effective.
          Our materials support parents, teachers, and ministry leaders in
          nurturing children&apos;s spiritual growth.
        </p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {resourceCategories.map((category) => (
            <li key={category.title}>
              <div aria-hidden="true" className={cn("flex h-16 w-16 items-center justify-center rounded-[100%_0_100%_0]", tones[category.tone])}>
                {category.icon}
              </div>
              <h3 className="mt-4 text-xl text-ccrm-blue">{category.title}</h3>
              <p className="mt-1">{category.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section id="bible-games" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="wrap">
        <h2 className="h-section">Bible games</h2>
        <p className="mt-4 max-w-3xl text-xl">
          Six games for children, teens and families. Play, learn and grow in Christ.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
          {games.map((resource) => <GameItem key={resource.title} resource={resource} />)}
        </ul>
      </div>
    </section>

    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <h2 className="h-section">New teaching materials</h2>
        <p className="mt-4 text-xl">Hard copies available for purchase.</p>
        <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {teaching.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
        </ul>
      </div>
    </section>

    <section className="on-dark bg-ccrm-blue text-white">
      <div className="wrap flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-3xl">Call to order any of these resources</h2>
        <div className="flex flex-wrap gap-4">
          {resourcePhones.map((phone) => (
            <a key={phone.href} href={phone.href} className="btn btn-white">{phone.label}</a>
          ))}
        </div>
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

export default Resources;
