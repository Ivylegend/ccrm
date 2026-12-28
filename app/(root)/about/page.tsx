import Image from "next/image";
import Link from "next/link";
import founders from "@/public/founders.jpeg";
import PageHeader from "@/components/PageHeader";
import AimsList from "@/components/AimsList";
import ProgramTiles from "@/components/ProgramTiles";
import NeedsList from "@/components/NeedsList";
import InvolvementWays from "@/components/InvolvementWays";
import CallToAction from "@/components/CallToAction";
import { pageMeta } from "@/lib/seo";
import { Scripture } from "@/components/OurVision";

export const metadata = pageMeta({
  title: "About CCRM | Christian Children's Organisation in Ibadan, Nigeria",
  description:
    "How Evangelists Nick and Shola Icha began Children's Creative Resource Ministry in 2022, and our vision, mission, strategy and ways to get involved.",
  path: "/about",
  image: "/web/heritage-banner.webp",
  imageAlt: "Six smiling Nigerian children in traditional dress",
});

export default function About() {
  return (
    <>
      <PageHeader
        tone="blue"
        title="About Children's Creative Resource Ministry"
        subtitle="A Christian missionary organisation focused on the salvation and holistic development of children."
        image="/web/character-charisma/2.webp"
        imageAlt="Ministry workers and children smiling together"
      />

      <section className="section" id="how-it-began">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src={founders}
            alt="Evangelists Nick and Shola Icha, founders of CCRM"
            className="w-full rounded-[2rem] lg:sticky lg:top-32"
          />
          <div>
            <h2 className="h-section">How it all began</h2>
            <div className="mt-6 space-y-4">
              <p>
                CCRM is a God-given initiative birthed in 2022 by Evangelists
                Nick and Shola Icha. Prior to this, Evangelist Nick Icha served
                as a full-time missionary in Children Evangelism Ministry
                International (CEM) for 30 years, retiring in 2021.
              </p>
              <p>
                The President and founder of CEM, Evangelist Tony Chukwudile,
                released Evangelists Nick and Shola Icha from their service in
                June 2022 during the National Executive Council meeting of CEM.
                Following this, the couple sought God&apos;s guidance for their
                next steps in ministry, leading to the birth of CCRM.
              </p>
              <p>
                In August 2023, Evangelist Tony Chukwudile dedicated Evangelists
                Nick and Shola Icha to their new assignment during the CEM
                International Children Ministers Conference (ICMC). He also
                pronounced blessings upon them to bear lasting fruits.
              </p>
              <p>
                CCRM was named on Saturday, 23rd July 2022, and registered with
                the Corporate Affairs Commission of Nigeria in 2023. The members
                of the Board of Trustees have also been duly appointed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="blessing" className="section bg-ccrm-mist">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-section">The CEM President&apos;s blessing</h2>
            <p className="mt-6">
              The President and founder of Children Evangelism Ministry
              International (CEM), Evangelist Tony Chukwudile, released
              Evangelists Nick &amp; Shola Icha from their service in CEM in June
              2022 during the National Executive Council meeting of CEM and
              dedicated the couple for their new assignment during the CEM
              International Children Ministers Conference (ICMC) in August 2023.
              He pronounced blessings on them, to go forth and bear abiding
              fruits.
            </p>
          </div>
          <Image
            src="/web/president-prayer.webp"
            width={1080}
            height={1029}
            alt="Evangelist Tony Chukwudile praying over Nick and Shola Icha"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover"
          />
        </div>
      </section>

      <section id="vision" className="section">
        <div id="mission" className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <h2 className="h-section">Our vision and mission</h2>
            <p className="mt-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              CCRM seeks to creatively reach boys and girls with the holistic
              gospel of our Lord Jesus Christ. The vision is to see them saved,
              filled with the Holy Spirit and discipled.
            </p>
            <p className="mt-5 max-w-2xl">
              Additionally, they will be helped to develop godly character,
              discover their potential, and maximise it for God&apos;s glory and
              humanity&apos;s benefit.
            </p>
          </div>
          <Scripture />
        </div>
        <div className="wrap mt-16 md:mt-24">
          <h2 className="text-3xl text-ccrm-blue">What we aim to do</h2>
          <AimsList className="mt-8" />
        </div>
      </section>

      {/* The photo has a black background, so it sits on black. */}
      <section className="on-dark bg-black text-white">
        <div className="wrap pb-10 pt-16 md:pt-24">
          <h2 className="text-[1.9rem] md:text-[2.75rem]">Our strategy</h2>
          <p className="mt-5 max-w-3xl text-xl md:text-2xl md:leading-relaxed">
            Our fundamental strategy is to present God&apos;s Word in creative and
            fun ways. Children are fun-loving, so it is essential to use
            enjoyable methods to draw them to Christ, making God&apos;s Word
            appealing and interesting.
          </p>
        </div>
        <Image
          src="/web/heritage-banner.webp"
          width={1275}
          height={362}
          alt="Six smiling Nigerian children in traditional dress from different cultures"
          className="mx-auto h-auto w-full max-w-[1275px]"
        />
        <p className="bg-ccrm-yellow px-5 py-6 text-center font-display text-2xl font-semibold text-ccrm-deep md:text-3xl">
          Lo, children are a heritage of the Lord: Psalm 127:3
        </p>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-section">Our programmes and projects</h2>
          <p className="mb-10 mt-4 max-w-2xl text-xl">
            Most of these programmes are free, with no registration fees attached.
          </p>
          <ProgramTiles />
        </div>
      </section>

      <NeedsList />
      <InvolvementWays id="get-involved" />

      <CallToAction
        title="Join our mission to support children's faith journey"
        text="Help us continue creating innovative resources and programs that nurture children's spiritual growth."
      >
        <Link href="/contact" className="btn btn-brand">Get involved</Link>
        <Link href="/donate" className="btn btn-line">Donate</Link>
      </CallToAction>
    </>
  );
}
