import Link from "next/link";
import LogoEmblem from "./LogoEmblem";

const NotFoundMessage = () => (
  <section className="bg-ccrm-mist text-ccrm-blue">
    <div className="wrap flex flex-col items-center pt-20 text-center">
      <h1 className="text-4xl md:text-6xl">We can&apos;t find that page</h1>
      <p className="mt-5 max-w-xl text-xl">
        It may have moved, or the link may be wrong. Try one of these instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-brand">Go to the home page</Link>
        <Link href="/programs" className="btn btn-line">See our programs</Link>
        <Link href="/contact" className="btn btn-line">Contact us</Link>
      </div>
      <LogoEmblem className="mb-16 mt-12 w-full max-w-md" />
    </div>
  </section>
);

export default NotFoundMessage;
