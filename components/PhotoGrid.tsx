import type { Photo } from "@/constants/programs";

const PhotoGrid = ({ photos }: { photos: Photo[] }) => (
  <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3">
    {photos.map((photo) => (
      <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full rounded-2xl" />
      </li>
    ))}
  </ul>
);

export default PhotoGrid;
