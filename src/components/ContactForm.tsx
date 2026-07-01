"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";
import { whatsapp, COMPANY } from "@/lib/company";

/**
 * No backend required: the form composes a pre-filled WhatsApp message and
 * opens the chat. Falls back gracefully — everything is just a deep link.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const compose = () => {
    const lines = [
      "Hi Karv Solutions,",
      name && `My name is ${name}.`,
      service && `I'm interested in: ${service}.`,
      message && `\n${message}`,
    ].filter(Boolean);
    return whatsapp(lines.join(" ").replace(" \n", "\n"));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(compose(), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-brand/60 focus:ring-4 focus:ring-brand/10";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted">
          Your name
        </label>
        <input
          className={field}
          placeholder="e.g. Priya Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted">
          What can we help with?
        </label>
        <select
          className={`${field} appearance-none`}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="" className="bg-canvas2">
            Choose a service…
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.brand} className="bg-canvas2">
              {s.brand}
            </option>
          ))}
          <option value="Something else" className="bg-canvas2">
            Something else
          </option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted">
          Message
        </label>
        <textarea
          className={`${field} min-h-[120px] resize-y`}
          placeholder="Tell us a little about what you need…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 font-display text-base font-semibold text-canvas shadow-brandSm transition-transform hover:bg-brandDeep active:scale-[0.99]"
      >
        Send on WhatsApp
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>
      <p className="text-center text-xs text-muted">
        Opens WhatsApp with your message ready to send to {COMPANY.phoneDisplay}.
      </p>
    </form>
  );
}
