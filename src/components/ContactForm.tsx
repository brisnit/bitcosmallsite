"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import { Arrow } from "./Arrow";

const topics = [...products.map((p) => p.name), "Other tooling", "Repair & re-tipping", "General question"];

/**
 * Contact form that composes an email in the visitor's own mail app (mailto:).
 * No server, no third-party service: delivery happens through the visitor's
 * email client, and the page says so. See README for adding server delivery.
 */
function Form({ initialTopic = "" }: { initialTopic?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const topic = get("topic");
    const subject = `Website inquiry${topic ? ` — ${topic}` : ""}${get("company") ? ` (${get("company")})` : ""}`;
    const details = [
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      get("phone") && `Phone: ${get("phone")}`,
      topic && `Regarding: ${topic}`,
    ].filter(Boolean);
    const body = [get("message"), "", "—", ...details].join("\n");

    // mailto: hands off to the mail app — not an internal navigation.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `${site.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 block w-full border-0 border-b-2 border-ink/20 bg-transparent px-0 py-3 text-lg text-ink placeholder:text-ink/35 transition-colors duration-200 focus:border-orange focus:outline-none focus:ring-0";
  const label = "text-xs font-bold uppercase tracking-[0.18em] text-navy";

  return (
    <form onSubmit={onSubmit} className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className={label}>
          Name <span aria-hidden="true">*</span>
        </label>
        <input id="cf-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-company" className={label}>
          Company
        </label>
        <input id="cf-company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          Email <span aria-hidden="true">*</span>
        </label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>
          Phone <span className="font-medium normal-case tracking-normal text-muted">(optional)</span>
        </label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-topic" className={label}>
          Regarding
        </label>
        <select id="cf-topic" name="topic" defaultValue={topics.includes(initialTopic) ? initialTopic : ""} className={field}>
          <option value="">Select a product or topic</option>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder="Hole size, formation, connection, quantity, timing…"
          className={`${field} resize-y`}
        />
      </div>
      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">* Required</p>
        <button type="submit" className="btn">
          Open email to send <Arrow />
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-ink sm:col-span-2">
        {sent && (
          <>
            Your email app should now be open with your message ready to send. If nothing opened, email us at{" "}
            <a href={site.email.href} className="font-semibold underline underline-offset-4">
              {site.email.display}
            </a>{" "}
            or call{" "}
            <a href={site.phone.href} className="font-semibold underline underline-offset-4">
              {site.phone.display}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

function FormWithParams() {
  const params = useSearchParams();
  return <Form initialTopic={params.get("product") ?? ""} />;
}

export function ContactForm() {
  return <FormWithParams />;
}

export { Form as ContactFormStatic };
