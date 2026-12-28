"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";

const ContactForm = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSending(true); setStatus(""); setFailed(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Your message could not be sent. Please try again.");
      form.reset();
      setStatus("Your message has been sent to the ministry. Thank you for getting in touch.");
    } catch (error) {
      setFailed(true);
      setStatus(error instanceof Error ? error.message : "Unable to send. Please email ccrmjuly2022@gmail.com.");
    } finally { setSending(false); }
  };

  return (
    <div className="rounded-[2rem] bg-ccrm-mist p-6 sm:p-10">
      <h2 className="mb-6 text-3xl text-ccrm-blue">
        Send us a message
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6" aria-busy={sending}>
        <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block font-bold"
            >
              Your name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              maxLength={120}
              required
              className="field"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block font-bold"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              maxLength={254}
              required
              className="field"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-1.5 block font-bold"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            maxLength={200}
            required
            className="field"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block font-bold"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            maxLength={5000}
            rows={5}
            required
            className="field resize-y"
          ></textarea>
        </div>

        <div>
          <button
            type="submit"
            disabled={sending}
            className="btn btn-brand w-full sm:w-auto"
          >
            <Send size={20} aria-hidden />
            {sending ? "Sending…" : "Send message"}
          </button>
        </div>
        {status && <p role={failed ? "alert" : "status"} className={failed ? "text-ccrm-red" : "text-ccrm-green"}>{status}</p>}
      </form>
    </div>
  );
};

export default ContactForm;
