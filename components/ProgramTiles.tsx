import Link from "next/link";
import { programs } from "@/constants/programs";
import { toneFills, tones } from "@/lib/tones";
import { cn } from "@/lib/utils";

// Two large tiles, three medium, then two large again.
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
];
const focus: Record<string, string> = {
  "bible-clubs": "center 20%",
  "bible-distribution": "center 22%",
  "game-outreach": "center 30%",
};

const ProgramTiles = () => (
  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
    {programs.map((program, i) => (
      <li key={program.id} className={cn(spans[i], i === 6 && "sm:col-span-2")}>
        <Link
          href={`/programs#${program.id}`}
          className={cn("group flex h-full flex-col overflow-hidden rounded-3xl", tones[program.tone])}
        >
          <div className="relative h-60 shrink-0 overflow-hidden lg:h-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={program.photos[0].src}
              alt={program.photos[0].alt}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ objectPosition: focus[program.id] }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              className="absolute inset-x-0 -bottom-px h-8 w-full"
            >
              <path
                className={toneFills[program.tone]}
                d={i % 2 ? "M0 10V7C30 8 65 6 100 0V10Z" : "M0 10V0C35 6 70 8 100 7V10Z"}
              />
            </svg>
          </div>
          <div className="px-6 pb-7 pt-3 md:px-8">
            <h3 className="text-2xl underline-offset-4 group-hover:underline">{program.title}</h3>
            <p className="mt-2 max-w-xl">{program.summary}</p>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

export default ProgramTiles;
