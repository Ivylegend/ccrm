import PageFan from "./PageFan";

interface CallToActionProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

const CallToAction = ({ title, text, children }: CallToActionProps) => (
  <section className="overflow-hidden bg-ccrm-yellow text-ccrm-deep">
    <div className="wrap grid items-end gap-10 pt-16 md:pt-20 lg:grid-cols-2">
      <div className="lg:pb-20">
        <h2 className="text-[1.9rem] md:text-[2.75rem]">{title}</h2>
        <p className="mt-4 max-w-xl text-xl">{text}</p>
        <div className="mt-8 flex flex-wrap gap-4">{children}</div>
      </div>
      <PageFan className="mx-auto w-full max-w-xl translate-y-1" />
    </div>
  </section>
);

export default CallToAction;
