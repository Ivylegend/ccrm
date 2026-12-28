import LogoEmblem from "./LogoEmblem";

interface CallToActionProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

const CallToAction = ({ title, text, children }: CallToActionProps) => (
  <section className="border-t-8 border-ccrm-yellow bg-white">
    <div className="wrap grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="h-section">{title}</h2>
        <p className="mt-4 max-w-xl text-xl">{text}</p>
        <div className="mt-8 flex flex-wrap gap-4 text-ccrm-blue">{children}</div>
      </div>
      <LogoEmblem className="mx-auto w-full max-w-md" />
    </div>
  </section>
);

export default CallToAction;
