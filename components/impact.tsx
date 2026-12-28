import Link from "next/link";
import AimsList from "./AimsList";

const strip = [
  { src: "/web/character-charisma/15.webp", alt: "Children around a birthday cake at camp" },
  { src: "/web/game-outreach/13.webp", alt: "A small girl in a pink cycling helmet" },
  { src: "/web/easter-outreach/2.webp", alt: "Children being served at the Easter outreach" },
  { src: "/web/character-charisma/12.webp", alt: "A teacher showing children how to play the keyboard" },
  { src: "/web/game-outreach/9.webp", alt: "Children raising their hands during a game outreach" },
];

const ImpactSection = () => (
  <section className="section bg-ccrm-mist">
    <div className="wrap">
      <h2 className="h-section">Making a difference in children&apos;s lives</h2>
      <p className="mt-4 max-w-2xl text-xl">
        Our ministry is dedicated to helping children develop a strong
        foundation of faith and character that will guide them throughout their
        lives.
      </p>
      <AimsList className="mt-10" />
    </div>
    <ul className="mt-14 flex h-56 gap-4 overflow-x-auto px-5 sm:px-8 md:h-72" tabIndex={0} aria-label="Photos from our programs">
      {strip.map((photo) => (
        <li key={photo.src} className="h-full shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-auto rounded-3xl" />
        </li>
      ))}
    </ul>
    <div className="wrap mt-8">
      <Link href="/gallery" className="btn btn-line text-ccrm-blue">
        See all photos
      </Link>
    </div>
  </section>
);

export default ImpactSection;
