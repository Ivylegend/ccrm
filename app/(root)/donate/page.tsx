import PageHeader from "@/components/PageHeader";
import AccountDetails from "@/components/AccountDetails";
import DonationImpact from "@/components/DonationImpact";
import NeedsList from "@/components/NeedsList";
import InvolvementWays from "@/components/InvolvementWays";

const Donate = () => (
  <>
    <PageHeader
      tone="red"
      title="Support our mission"
      subtitle="Your generosity makes a lasting impact on children's education across Nigeria."
      image="/web/bible-distribution/2.webp"
      imageAlt="A girl in a pink dress holding up her new children's Bible"
      focus="center 22%"
    >
      <a href="#bank-transfer" className="btn btn-sun">Donate now</a>
    </PageHeader>
    <AccountDetails />
    <DonationImpact />
    <InvolvementWays />
    <NeedsList />
  </>
);

export default Donate;
