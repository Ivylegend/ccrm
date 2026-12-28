import { aims } from "@/constants";
import { cn } from "@/lib/utils";

const marks = ["bg-ccrm-red", "bg-ccrm-yellow", "bg-ccrm-green", "bg-ccrm-sky", "bg-ccrm-blue"];

const AimsList = ({ className }: { className?: string }) => (
  <ul className={cn("grid gap-x-12 gap-y-5 md:grid-cols-2", className)}>
    {aims.map((aim, i) => (
      <li key={aim} className="flex gap-4">
        {/* A single page from the logo's book */}
        <span
          aria-hidden="true"
          className={cn("mt-2 h-3 w-7 shrink-0 -rotate-12 rounded-[100%_0_100%_0]", marks[i % marks.length])}
        />
        {aim}
      </li>
    ))}
  </ul>
);

export default AimsList;
