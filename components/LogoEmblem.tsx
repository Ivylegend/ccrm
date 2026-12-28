import Image from "next/image";
import { cn } from "@/lib/utils";

/** The light bulb and open book, cut from the official logo artwork. Needs a light background. */
const LogoEmblem = ({ className }: { className?: string }) => (
  <Image
    src="/web/logo-emblem.webp"
    width={1200}
    height={921}
    alt=""
    className={cn("h-auto", className)}
  />
);

export default LogoEmblem;
