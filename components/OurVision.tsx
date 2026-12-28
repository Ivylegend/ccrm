import Link from "next/link";

const OurVision = () => (
  <section className="section">
    <div className="wrap grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
      <div>
        <h2 className="h-section">Our mission</h2>
        <p className="mt-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          CCRM seeks to creatively share the holistic gospel of our Lord Jesus
          Christ with boys and girls. The vision is to see them saved, filled
          with the Holy Spirit, and discipled.
        </p>
        <p className="mt-5 max-w-2xl">
          Additionally, they will be helped to develop godly character, discover
          their potential, and maximise it for God&apos;s glory and
          humanity&apos;s benefit.
        </p>
        <Link href="/about#vision" className="btn btn-brand mt-8">
          Read about our vision
        </Link>
      </div>
      <Scripture />
    </div>
  </section>
);

export const Scripture = () => (
  <div className="flex flex-col gap-8 self-center">
    <blockquote className="border-l-8 border-ccrm-yellow pl-6">
      <p className="font-display text-2xl leading-snug text-ccrm-blue">
        The Lord gave the word: great was the company of those that published it.
      </p>
      <cite className="mt-2 block not-italic">Psalm 68:11 (KJV)</cite>
    </blockquote>
    <blockquote className="border-l-8 border-ccrm-red pl-6">
      <p className="font-display text-2xl leading-snug text-ccrm-blue">
        A wise teacher makes learning a joy.
      </p>
      <cite className="mt-2 block not-italic">Proverbs 15:2a (TLB)</cite>
    </blockquote>
  </div>
);

export default OurVision;
