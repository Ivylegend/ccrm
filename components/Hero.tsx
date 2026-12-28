import Link from "next/link";
import BookHero from "./BookHero";

const Hero = () => (
  <section className="overflow-hidden bg-ccrm-mist">
    <div className="wrap grid items-center gap-6 pb-12 pt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:pb-16 lg:pt-12">
      <div>
        <h1 className="text-[2.75rem] leading-[1.05] text-ccrm-blue sm:text-6xl xl:text-7xl">
          Children&apos;s Creative Resource Ministry
        </h1>
        <p className="mt-6 max-w-lg text-xl">
          A Christian missionary organisation focused on the salvation and
          holistic development of children.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/programs" className="btn btn-brand">
            See our programs
          </Link>
          <Link href="/about#get-involved" className="btn btn-line text-ccrm-blue">
            Get involved
          </Link>
        </div>
      </div>
      <figure>
        <BookHero />
        <figcaption className="mt-5 text-center font-display text-xl font-medium text-ccrm-blue">
          Teaching and equipping children for Christ
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
