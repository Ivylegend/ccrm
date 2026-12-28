"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Dialog, DialogClose, DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { galleryGroups, galleryImages } from "@/constants/images";
import { cn } from "@/lib/utils";

const GalleryView = () => {
  const [group, setGroup] = useState<string | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const images = group ? galleryImages.filter((img) => img.group === group) : galleryImages;
  const current = index === null ? null : images[index];
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + images.length) % images.length));

  return (
    <>
      <PageHeader
        tone="sky"
        title="Gallery"
        subtitle="Moments of joy, learning, and spiritual growth from our children's ministry."
        image="/web/character-charisma/15.webp"
        imageAlt="Children gathered around a birthday cake"
      />

      <section className="wrap py-12 md:py-16">
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-3">
          {[null, ...galleryGroups].map((name) => (
            <button
              key={name ?? "all"}
              type="button"
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
              className={cn(
                "rounded-full border-2 border-ccrm-blue px-5 py-2 font-display font-medium transition-colors",
                group === name ? "bg-ccrm-blue text-white" : "text-ccrm-blue hover:bg-ccrm-mist"
              )}
            >
              {name ?? "All photos"}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
          {images.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open ${image.alt}`}
              className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl sm:mb-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.thumbnail}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
                className="h-auto w-full transition-opacity hover:opacity-85"
              />
            </button>
          ))}
        </div>
      </section>

      <Dialog open={!!current} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogPortal>
          <DialogOverlay className="bg-ccrm-deep/95" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            className="on-dark fixed inset-0 z-50 flex flex-col items-center justify-center p-4 text-white focus:outline-none"
          >
            {current && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  className="min-h-0 max-w-full rounded-2xl object-contain md:max-w-[80vw]"
                />
                <div className="mt-4 flex shrink-0 items-center gap-4">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="rounded-full bg-white/15 p-3 hover:bg-white/30">
                    <ChevronLeft size={24} />
                  </button>
                  <DialogPrimitive.Title className="min-w-40 text-center text-lg font-normal">
                    {current.group}
                    <span className="block text-base">{index! + 1} of {images.length}</span>
                  </DialogPrimitive.Title>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="rounded-full bg-white/15 p-3 hover:bg-white/30">
                    <ChevronRight size={24} />
                  </button>
                </div>
              </>
            )}
            <DialogClose aria-label="Close photo" className="absolute right-4 top-4 rounded-full bg-ccrm-deep p-3 hover:bg-ccrm-blue">
              <X size={24} />
            </DialogClose>
          </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </>
  );
};

export default GalleryView;
