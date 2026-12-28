import Link from "next/link";
import PhotoFan from "./PhotoFan";
import { programPath, programs } from "@/constants/programs";
import { cn } from "@/lib/utils";

/** Each program with its photo carousel, on alternating sides. */
const ProgramShowcase = () => (
  <div className="space-y-20 md:space-y-28">
    {programs.map((program, i) => (
      <article key={program.slug} className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className={cn(i % 2 === 1 && "lg:order-2")}>
          <PhotoFan photos={program.photos} tone={program.tone} focus={program.focus} label={`${program.title} photos`} />
        </div>
        <div>
          <h3 className="text-3xl text-ccrm-blue md:text-4xl">
            <Link href={programPath(program)} className="underline-offset-8 hover:underline">
              {program.title}
            </Link>
          </h3>
          <p className="mt-4 max-w-lg text-xl">{program.summary}</p>
          <Link
            href={programPath(program)}
            aria-label={`Learn more about ${program.title}`}
            className="btn btn-brand mt-7"
          >
            Learn more
          </Link>
        </div>
      </article>
    ))}
  </div>
);

export default ProgramShowcase;
