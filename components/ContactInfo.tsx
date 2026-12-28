const link = "font-bold text-ccrm-blue underline decoration-2 underline-offset-4 hover:decoration-ccrm-yellow";

const ContactInfo = () => (
  <div>
    <h2 className="h-section">Get in touch</h2>
    <p className="mt-4 max-w-lg text-xl">
      Whether you have questions about our programs, need resources for your
      children&apos;s ministry, or want to get involved, we&apos;re here to help.
    </p>
    <dl className="mt-10 space-y-7">
      <div className="border-l-8 border-ccrm-green pl-5">
        <dt className="font-display text-xl font-semibold text-ccrm-blue">Call or WhatsApp</dt>
        <dd className="mt-1">
          Main office: <a className={link} href="tel:+2347043454841">0704 345 4841</a>
          <br />
          WhatsApp: <a className={link} href="https://wa.me/2347084925570">0708 492 5570</a>
        </dd>
      </div>
      <div className="border-l-8 border-ccrm-sky pl-5">
        <dt className="font-display text-xl font-semibold text-ccrm-blue">Email</dt>
        <dd className="mt-1">
          <a className={link} href="mailto:ccrmjuly2022@gmail.com">ccrmjuly2022@gmail.com</a>
        </dd>
      </div>
      <div className="border-l-8 border-ccrm-red pl-5">
        <dt className="font-display text-xl font-semibold text-ccrm-blue">Visit</dt>
        <dd className="mt-1">
          House 43, Road 5, Aho Agbeja Estate,
          <br />
          Ajibode, Ibadan, Oyo State, Nigeria
        </dd>
      </div>
    </dl>
  </div>
);

export default ContactInfo;
