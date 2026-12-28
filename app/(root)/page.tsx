import Link from "next/link";
import Hero from "@/components/Hero";
import OurVision from "@/components/OurVision";
import ProgramShowcase from "@/components/ProgramShowcase";
import HowItBegan from "@/components/how-it-began";
import ImpactSection from "@/components/impact";
import CallToAction from "@/components/CallToAction";
import NewsList from "@/components/NewsList";
import { getNews } from "@/lib/news";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Children's Creative Resource Ministry (CCRM) | Children's Ministry in Ibadan, Nigeria",
  description:
    "CCRM is a children's ministry in Ibadan, Nigeria. Free holiday camps, Bible clubs, game outreaches, Bible games, flashcards and teacher training.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <OurVision />
      <section className="pb-16 md:pb-24">
        <div className="wrap">
          <h2 className="h-section">Our programs</h2>
          <p className="mb-14 mt-4 max-w-2xl text-xl">
            Most of these programmes are free, with no registration fees attached.
          </p>
          <ProgramShowcase />
        </div>
      </section>
      <HowItBegan />
      <ImpactSection />
      <section className="section bg-ccrm-mist">
        <div className="wrap">
          <h2 className="h-section mb-10">Latest news</h2>
          <NewsList posts={getNews().slice(0, 3)} />
          <Link href="/news" className="btn btn-line mt-10 text-ccrm-blue">Read all news</Link>
        </div>
      </section>
      <CallToAction
        title="Join us in nurturing children's faith"
        text="Together, we can make a lasting impact on the lives of children through creative resources and engaging programs."
      >
        <Link href="/contact" className="btn btn-brand">Contact us</Link>
        <Link href="/resources" className="btn btn-line">Explore our resources</Link>
      </CallToAction>
    </>
  );
}
