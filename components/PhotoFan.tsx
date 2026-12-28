"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Photo } from "@/constants/programs";
import { toneFills, type Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

interface PhotoFanProps {
  photos: Photo[];
  tone: Tone;
  /** Names the carousel for screen readers. */
  label: string;
  focus?: string;
}

const control =
  "flex h-11 w-11 items-center justify-center rounded-full border-2 border-ccrm-blue/25 text-ccrm-blue transition-colors hover:border-ccrm-blue hover:bg-ccrm-blue hover:text-white";

/** Photos fanned like cards in a hand. Plays only while on screen, and stops once someone takes over. */
const PhotoFan = ({ photos, tone, label, focus }: PhotoFanProps) => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held || !visible || count < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 4000);
    return () => clearInterval(timer);
  }, [playing, held, visible, count]);

  const go = (by: number) => {
    setPlaying(false);
    setIndex((i) => (i + by + count) % count);
  };

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label={label}>
      <div
        className="relative mx-auto aspect-[4/3] w-full max-w-[560px] touch-pan-y overflow-hidden sm:overflow-visible"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - (touchX.current ?? 0);
          if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
        }}
      >
        {/* A page from the logo's book, in the program's colour */}
        <svg aria-hidden="true" viewBox="0 0 560 420" className="absolute inset-0 h-full w-full overflow-visible">
          <path
            className={toneFills[tone]}
            d="M30 92C36 54 64 40 104 46C250 66 380 40 486 24C522 20 540 38 542 74L552 330C552 372 530 390 490 388C350 378 210 398 84 408C44 410 22 392 20 354Z"
          />
        </svg>
        {photos.map((photo, i) => {
          let offset = (i - index + count) % count;
          if (offset > count / 2) offset -= count;
          // Keep only nearby photos on the page so the rest don't download early.
          if (Math.abs(offset) > 2) return null;
          const current = offset === 0;
          return (
            <div
              key={photo.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!current}
              onClick={current ? undefined : () => go(offset)}
              className={cn(
                "absolute left-[17%] top-[13%] h-[72%] w-[66%] overflow-hidden rounded-3xl border-[6px] border-white bg-ccrm-mist shadow-[0_8px_24px_rgba(32,34,107,0.28)] transition-[transform,opacity] duration-700 ease-out",
                !current && "cursor-pointer"
              )}
              style={{
                transform: `translateX(${offset * 34}%) rotate(${offset * 9}deg) scale(${current ? 1 : 0.84})`,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
                zIndex: 10 - Math.abs(offset),
                pointerEvents: Math.abs(offset) > 1 ? "none" : undefined,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ objectPosition: i === 0 ? focus : "center 35%" }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button type="button" className={control} onClick={() => go(-1)} aria-label="Previous photo">
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className={control}
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button type="button" className={control} onClick={() => go(1)} aria-label="Next photo">
          <ChevronRight size={22} />
        </button>
        <span className="min-w-16 text-base tabular-nums">
          {index + 1} of {count}
        </span>
      </div>
    </div>
  );
};

export default PhotoFan;
