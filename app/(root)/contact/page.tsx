import PageHeader from "@/components/PageHeader";
import ContactInfo from "@/components/ContactInfo";
import ContactForm from "@/components/ContactForm";
import NewsletterSignup from "@/components/NewsletterSignup";

const Contact = () => (
  <>
    <PageHeader
      tone="yellow"
      title="Contact us"
      subtitle="We'd love to hear from you. Reach out with questions, requests, or to get involved."
      image="/web/character-charisma/6.webp"
      imageAlt="Five CCRM team members standing together"
      focus="center 60%"
    />
    <section className="section">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
    <NewsletterSignup />
  </>
);

export default Contact;
