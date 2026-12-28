const impacts = [
  { amount: "₦5,000", impact: "Provides educational materials for one child for a month", beneficiaries: "1 child" },
  { amount: "₦20,000", impact: "Funds a teacher training workshop for effective teaching methods", beneficiaries: "Impacts 30+ children" },
  { amount: "₦50,000", impact: "Supplies a classroom with essential learning resources", beneficiaries: "Benefits an entire class" },
  { amount: "₦100,000", impact: "Sponsors a community learning center for a month", beneficiaries: "Serves an entire community" },
];

const DonationImpact = () => (
  <section className="section bg-ccrm-yellow text-ccrm-deep">
    <div className="wrap">
      <h2 className="text-[1.9rem] md:text-[2.75rem]">What your donation does</h2>
      <dl className="mt-10 divide-y-2 divide-ccrm-deep/20 border-y-2 border-ccrm-deep/20">
        {impacts.map((item) => (
          <div key={item.amount} className="grid gap-x-8 gap-y-1 py-6 md:grid-cols-[15rem_1fr_auto] md:items-baseline">
            <dt className="font-display text-4xl font-semibold">{item.amount}</dt>
            <dd className="text-xl">{item.impact}</dd>
            <dd>{item.beneficiaries}</dd>
          </div>
        ))}
      </dl>
      <figure className="mt-12 max-w-3xl">
        <blockquote className="font-display text-2xl leading-snug md:text-3xl">
          &ldquo;Every contribution, no matter the size, brings us closer to our
          goal of taking the Word of God to every child in Nigeria.&rdquo;
        </blockquote>
        <figcaption className="mt-3">CCRM Leadership</figcaption>
      </figure>
    </div>
  </section>
);

export default DonationImpact;
