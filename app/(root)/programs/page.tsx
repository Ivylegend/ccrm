import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";
import { programs } from "@/constants/programs";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

const Programs = () => (
  <>
    <PageHeader
      tone="green"
      title="Our programs"
      subtitle="Creative, engaging activities designed to nurture children's faith and character development."
      image="/web/game-outreach/8.webp"
      imageAlt="Children and volunteers holding hands in a circle outdoors"
    />

    <section className="pt-14 md:pt-20">
      <div className="wrap">
        <p className="max-w-3xl text-xl md:text-2xl md:leading-relaxed">
          Our programs are designed to make faith education engaging, meaningful,
          and fun. Each program incorporates creative elements that capture
          children&apos;s imagination while teaching important values and biblical
          principles.
        </p>
        <nav aria-label="Programs on this page" className="mt-8 flex flex-wrap gap-3">
          {programs.map((program) => (
            <a
              key={program.id}
              href={`#${program.id}`}
              className={cn("rounded-full px-5 py-2.5 font-display font-medium underline-offset-4 hover:underline", tones[program.tone])}
            >
              {program.title}
            </a>
          ))}
        </nav>
      </div>
    </section>

    <div className="wrap space-y-20 py-16 md:space-y-28 md:py-24">
      {programs.map((program, i) => {
        const [lead, second] = program.photos;
        const flip = i % 2 === 1;
        return (
          <section key={program.id} id={program.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={cn("relative pb-10", flip && "lg:order-2")}>
              {/* eslint-disable @next/next/no-img-element */}
              <img
                src={lead.src}
                alt={lead.alt}
                loading="lazy"
                className={cn("aspect-[4/3] w-[88%] rounded-[2rem] object-cover object-[center_25%]", flip && "ml-auto")}
              />
              <img
                src={second.src}
                alt={second.alt}
                loading="lazy"
                className={cn(
                  "absolute bottom-0 aspect-square w-[42%] rounded-[1.5rem] border-8 border-white object-cover object-[center_25%]",
                  flip ? "left-0" : "right-0"
                )}
              />
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <div>
              <h2 className={cn("inline-block rounded-2xl px-5 py-2 text-3xl md:text-4xl", tones[program.tone])}>
                {program.title}
              </h2>
              <p className="mt-6">{program.description}</p>
              {program.activities.length > 0 && (
                <>
                  <h3 className="mt-6 text-xl text-ccrm-blue">
                    {program.id === "training" ? "What we cover" : "Activities include"}
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-ccrm-red">
                    {program.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        );
      })}
    </div>

    <CallToAction
      title="Ready to join one of our programs?"
      text="Contact us to learn more about program schedules, registration, and how you can participate or volunteer."
    >
      <Link href="/contact" className="btn btn-brand">Contact us</Link>
    </CallToAction>
  </>
);

export default Programs;
