import { involvementWays } from "@/constants";
import { cn } from "@/lib/utils";

const bars = ["border-ccrm-red", "border-ccrm-yellow", "border-ccrm-green", "border-ccrm-sky", "border-ccrm-blue", "border-ccrm-ink"];

const InvolvementWays = ({ id }: { id?: string }) => (
  <section className="section" id={id}>
    <div className="wrap">
      <h2 className="h-section">How you can get involved</h2>
      <p className="mt-4 max-w-2xl text-xl">
        Join us in our mission to support children&apos;s spiritual growth and
        development.
      </p>
      <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {involvementWays.map((way, i) => (
          <div key={way.title} className={cn("border-t-8 pt-5", bars[i])}>
            <dt className="font-display text-2xl font-semibold text-ccrm-blue">{way.title}</dt>
            <dd className="mt-2">{way.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default InvolvementWays;
