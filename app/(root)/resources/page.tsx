import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";
import { featuredResources, resourceCategories } from "@/constants";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const games = featuredResources.filter((r) => !r.isNewRelease);
const teaching = featuredResources.filter((r) => r.isNewRelease);

const phones = [
  { href: "tel:+2347084925570", label: "0708 492 5570" },
  { href: "tel:+2348062302890", label: "0806 230 2890" },
];

const ResourceItem = ({ resource }: { resource: (typeof featuredResources)[number] }) => (
  <li className="flex flex-col">
    <div className="flex h-80 items-center justify-center rounded-3xl bg-ccrm-mist p-5">
      <Image src={resource.image} alt={`${resource.title} cover`} className="h-full w-full object-contain" />
    </div>
    <p className="mt-5">{resource.type}</p>
    <h3 className="text-2xl text-ccrm-blue">{resource.title}</h3>
    <p className="mt-2">{resource.description.title}</p>
    <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-ccrm-red">
      {resource.description.body.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  </li>
);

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

    <section className="pb-16 md:pb-24">
      <div className="wrap">
        <Image
          src="/web/bible-games.webp"
          width={1600}
          height={799}
          alt="Bible games for children, teens and families: character building, charity, evangelism, victorious Christian living and spiritual warfare"
          className="h-auto w-full rounded-[2rem] border-2 border-ccrm-mist"
        />
        <h2 className="h-section mt-14">Bible games</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((resource) => <ResourceItem key={resource.title} resource={resource} />)}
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
          {phones.map((phone) => (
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
