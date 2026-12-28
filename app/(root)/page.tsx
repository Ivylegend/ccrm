import Link from "next/link";
import Hero from "@/components/Hero";
import OurVision from "@/components/OurVision";
import ProgramTiles from "@/components/ProgramTiles";
import HowItBegan from "@/components/how-it-began";
import ImpactSection from "@/components/impact";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <OurVision />
      <section className="pb-8 md:pb-12">
        <div className="wrap">
          <h2 className="h-section">Our programs</h2>
          <p className="mb-10 mt-4 max-w-2xl text-xl">
            Most of these programmes are free, with no registration fees attached.
          </p>
          <ProgramTiles />
        </div>
      </section>
      <HowItBegan />
      <ImpactSection />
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
