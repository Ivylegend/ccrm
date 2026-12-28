import GalleryView from "@/components/GalleryView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Photo Gallery | Children's Camps & Outreaches in Ibadan | CCRM",
  description:
    "Photos from CCRM's children's holiday camps, game outreaches, Easter and Christmas events and Bible distribution in Ibadan, Nigeria.",
  path: "/gallery",
  image: "/web/character-charisma/15.webp",
  imageAlt: "Children gathered around a cake at camp",
});

export default function Gallery() {
  return <GalleryView />;
}
