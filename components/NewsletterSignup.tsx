"use client";

import { FormEvent, useState } from "react";

export default function NewsletterSignup() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true); setStatus(""); setFailed(false);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Unable to send your request. Please try again.");
      form.reset();
      setStatus("Your request has been sent to the ministry. The team will follow up about newsletter updates.");
    } catch (error) {
      setFailed(true);
      setStatus(error instanceof Error ? error.message : "Unable to send. Please email ccrmjuly2022@gmail.com.");
    } finally { setSending(false); }
  }
  return (
    <section className="section on-dark bg-ccrm-sky text-white">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[1.9rem] md:text-[2.75rem]">Request newsletter updates</h2>
          <p className="mt-4 text-xl">Ask the ministry to send you updates about resources, upcoming events, and children&apos;s ministry.</p>
        </div>
        <form onSubmit={submit} aria-busy={sending}>
          <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label htmlFor="newsletter-email" className="mb-1.5 block font-bold">Email address</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="newsletter-email" name="email" type="email" autoComplete="email" maxLength={254} className="field min-w-0 flex-1" required />
            <button disabled={sending} type="submit" className="btn btn-sun">{sending ? "Sending…" : "Send request"}</button>
          </div>
          {status && <p role={failed ? "alert" : "status"} className="mt-3 font-bold">{status}</p>}
          <p className="mt-3">Your email address will be sent to the ministry to handle your request.</p>
        </form>
      </div>
    </section>
  );
}
