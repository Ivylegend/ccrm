import { needs } from "@/constants";

const NeedsList = () => (
  <section className="section bg-ccrm-mist">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <h2 className="h-section">Our projects and needs</h2>
        <p className="mt-4">These are the people and things that would help us reach more children.</p>
      </div>
      <ul className="flex flex-wrap content-start gap-3">
        {needs.map((need) => (
          <li key={need} className="rounded-2xl bg-white px-5 py-3 text-xl text-ccrm-blue">
            {need}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default NeedsList;
