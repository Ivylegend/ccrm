import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallToAction from "@/components/CallToAction";
import PhotoFan from "@/components/PhotoFan";
import PhotoGrid from "@/components/PhotoGrid";
import { programPath, programs } from "@/constants/programs";
import { pageMeta } from "@/lib/seo";
import { tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => programs.map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return programs.find((program) => program.slug === slug)!;
};

export async function generateMetadata(props: Props) {
  const program = await find(props);
  return pageMeta({
    ...program.seo,
    path: programPath(program),
    image: program.photos[0].src,
    imageAlt: program.photos[0].alt,
  });
}

export default async function ProgramPage(props: Props) {
  const program = await find(props);
  const others = programs.filter((other) => other.slug !== program.slug);
  return (
    <>
      <Breadcrumbs parent={{ label: "Programs", href: "/programs" }} current={{ label: program.title, href: programPath(program) }} />
      <section className="wrap grid items-center gap-10 overflow-x-clip pb-16 pt-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pb-20">
        <div>
          <h1 className="text-4xl text-ccrm-blue md:text-6xl">{program.title}</h1>
          <p className="mt-5 max-w-lg text-xl">{program.summary}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-brand">Ask about this program</Link>
            <Link href="/donate" className="btn btn-line text-ccrm-blue">Support it</Link>
          </div>
        </div>
        <PhotoFan photos={program.photos} tone={program.tone} focus={program.focus} label={`${program.title} photos`} />
      </section>

      <section className={tones[program.tone]}>
        <dl className="wrap flex flex-wrap gap-x-14 gap-y-6 py-10">
          {program.facts.map((fact) => (
            <div key={fact.label} className="max-w-sm">
              <dt>{fact.label}</dt>
              <dd className="font-display text-xl font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className={cn("wrap grid gap-12", program.activities.length > 0 && "lg:grid-cols-[1.4fr_1fr] lg:gap-20")}>
          <div>
            <h2 className="h-section">About the program</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-xl">
              {program.description.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
          {program.activities.length > 0 && (
            <div>
              <h2 className="text-3xl text-ccrm-blue">{program.activitiesTitle}</h2>
              <ul className="mt-6 list-disc space-y-2.5 pl-6 marker:text-ccrm-red">
                {program.activities.map((activity) => <li key={activity}>{activity}</li>)}
              </ul>
            </div>
          )}
        </div>
      </section>

      {program.photos.length > 3 && (
        <section className="pb-16 md:pb-24">
          <div className="wrap">
            <h2 className="h-section mb-8">Photos</h2>
            <PhotoGrid photos={program.photos} />
          </div>
        </section>
      )}

      <nav aria-label="Other programs" className="bg-ccrm-mist py-14">
        <div className="wrap">
          <h2 className="text-3xl text-ccrm-blue">Other programs</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={programPath(other)}
                  className={cn("block rounded-full px-5 py-2.5 font-display font-medium underline-offset-4 hover:underline", tones[other.tone])}
                >
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CallToAction
        title="Would you like to take part?"
        text="Contact us to learn more about schedules, registration, and how you can participate or volunteer."
      >
        <Link href="/contact" className="btn btn-brand">Contact us</Link>
      </CallToAction>
    </>
  );
}
