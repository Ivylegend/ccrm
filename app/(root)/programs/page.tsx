import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";
import ProgramTiles from "@/components/ProgramTiles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Children's Programs in Ibadan: Camps, Bible Clubs & Outreaches | CCRM",
  description:
    "Free Christian programs for children in Ibadan, Nigeria: holiday camps, weekly Bible clubs, monthly games, Easter and Christmas outreaches, and training.",
  path: "/programs",
  image: "/web/character-charisma/9.webp",
  imageAlt: "A classroom full of children at camp",
});

const Programs = () => (
  <>
    <PageHeader
      tone="green"
      title="Our programs"
      subtitle="Creative, engaging activities designed to nurture children's faith and character development."
      image="/web/game-outreach/8.webp"
      imageAlt="Children and volunteers holding hands in a circle outdoors"
    />
    <section className="section">
      <div className="wrap">
        <h2 className="h-section">Engaging programs for children of all ages</h2>
        <p className="mb-12 mt-4 max-w-3xl text-xl">
          Our programs are designed to make faith education engaging, meaningful,
          and fun. Each program incorporates creative elements that capture
          children&apos;s imagination while teaching important values and biblical
          principles. Choose one to read more and see photos.
        </p>
        <ProgramTiles />
      </div>
    </section>
    <CallToAction
      title="Ready to join one of our programs?"
      text="Contact us to learn more about program schedules, registration, and how you can participate or volunteer."
    >
      <Link href="/contact" className="btn btn-brand">Contact us</Link>
    </CallToAction>
  </>
);

export default Programs;
