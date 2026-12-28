"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const accountNumber = "2301170538";

const AccountDetails = () => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="bank-transfer" className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h-section">Donate by bank transfer</h2>
          <p className="mt-4 max-w-xl text-xl">
            Transfer your donation to the ministry&apos;s account. Please include
            the donation&apos;s purpose in your transfer reference.
          </p>
          <p className="mt-4 max-w-xl">
            If you need an acknowledgement, email{" "}
            <a href="mailto:ccrmjuly2022@gmail.com" className="font-bold text-ccrm-blue underline underline-offset-4">
              ccrmjuly2022@gmail.com
            </a>{" "}
            with your transfer reference.
          </p>
        </div>
        <div className="on-dark rounded-[2rem] bg-ccrm-blue p-7 text-white sm:p-10">
          <dl className="space-y-6">
            <div>
              <dt>Account number</dt>
              <dd className="mt-1 font-display text-4xl font-semibold tracking-wide sm:text-5xl">{accountNumber}</dd>
            </div>
            <div>
              <dt>Bank</dt>
              <dd className="mt-1 font-display text-2xl font-medium">UBA</dd>
            </div>
            <div>
              <dt>Account name</dt>
              <dd className="mt-1 font-display text-2xl font-medium">Children&apos;s Creative Resource Ministry</dd>
            </div>
          </dl>
          <button type="button" onClick={copy} className="btn btn-sun mt-8">
            {status === "copied" ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden />}
            {status === "copied" ? "Copied" : "Copy account number"}
          </button>
          <p role="status" className={status === "failed" ? "mt-3" : "sr-only"}>
            {status === "copied" && "Account number copied"}
            {status === "failed" && "Copying didn't work. Select the number above instead."}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AccountDetails;
