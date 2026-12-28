import Image from "next/image";
import Link from "next/link";
import founders from "@/public/founders.jpeg";

const HowItBegan = () => (
  <section className="section bg-ccrm-mist">
    <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Image
        src={founders}
        alt="Evangelists Nick and Shola Icha, founders of CCRM"
        className="w-full rounded-[2rem]"
      />
      <div>
        <h2 className="h-section">How it all began</h2>
        <div className="mt-6 max-w-xl space-y-4">
          <p>
            The vision of Children&apos;s Creative Resource Ministry (CCRM) was
            birthed in 2022 through a couple, Evangelists Nick &amp; Shola Icha.
            This was after spending time with the Lord to receive directions. In
            2021, Evangelist Nick Icha retired from Children Evangelism Ministry
            International (CEM) after a 30-year full time missionary service
            with the organisation.
          </p>
          <p>
            CCRM was named on 23rd July, 2022 and registered with the Corporate
            Affairs Commission of Nigeria in 2023. The Board of Trustees of CCRM
            have been duly appointed.
          </p>
        </div>
        <Link href="/about#how-it-began" className="btn btn-brand mt-8">
          Read our story
        </Link>
      </div>
    </div>
  </section>
);

export default HowItBegan;
