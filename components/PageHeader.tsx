import { cn } from "@/lib/utils";
import { tones, type Tone } from "@/lib/tones";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  /** Which part of the photo to keep in view, e.g. "center 30%". */
  focus?: string;
  tone: Tone;
  children?: React.ReactNode;
}

/** Page title on one of the book's page colours, beside a ministry photo with a turned-page edge. */
const PageHeader = ({ title, subtitle, image, imageAlt, focus = "center", tone, children }: PageHeaderProps) => (
  <header className={cn("relative overflow-hidden", tones[tone])}>
    <div className="wrap grid lg:min-h-[440px] lg:grid-cols-2">
      <div className="flex flex-col items-start justify-center py-12 lg:py-20 lg:pr-12">
        <h1 className="text-4xl md:text-5xl lg:text-[3.5rem]">{title}</h1>
        <p className="mt-5 max-w-lg text-xl">{subtitle}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
    <div className="page-edge relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        className="h-full w-full object-cover"
        style={{ objectPosition: focus }}
      />
    </div>
    <svg aria-hidden="true" className="absolute h-0 w-0">
      <clipPath id="page-edge-side" clipPathUnits="objectBoundingBox">
        <path d="M0.16 0C0.02 0.3 0 0.62 0.1 1H1V0Z" />
      </clipPath>
      <clipPath id="page-edge-top" clipPathUnits="objectBoundingBox">
        <path d="M0 0.14C0.3 0 0.65 0 1 0.1V1H0Z" />
      </clipPath>
    </svg>
  </header>
);

export default PageHeader;
