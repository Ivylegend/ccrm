import photos from "./photos.json";

const groups: Record<string, string> = {
  "game-outreach": "Game outreach",
  "character-charisma": "Holiday camps",
  "easter-outreach": "Easter outreach",
  "christmas-outreach": "Christmas outreach",
  "bible-distribution": "Bible distribution",
};

const counts: Record<string, number> = {};

/** Every ministry photo. `thumbnail` is a small WebP copy of `src`. */
export const galleryImages: GalleryImage[] = photos.map((photo, index) => {
  const group = groups[photo.group];
  counts[group] = (counts[group] ?? 0) + 1;
  return {
    id: index + 1,
    src: photo.src,
    thumbnail: photo.thumb,
    width: photo.width,
    height: photo.height,
    alt: `${group}, photo ${counts[group]}`,
    group,
  };
});

export const galleryGroups = Object.values(groups);
