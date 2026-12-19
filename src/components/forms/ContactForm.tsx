"use client";

import { useState, type FormEvent, type ReactNode } from "react";

const whatsapp = "https://wa.me/919443370985";

function readEnquiry(form: HTMLFormElement) {
  const fields = new FormData(form);
  const value = (name: string) => String(fields.get(name) ?? "").trim();
  return {
    kind: "enquiry",
    name: value("name"),
    phone: value("phone"),
    project_type: value("project_type"),
    location: value("location"),
    message: value("message"),
  };
}

export function ContactForm({ children }: { children: ReactNode }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = readEnquiry(event.currentTarget);
    const button = (event.nativeEvent as SubmitEvent).submitter;

    if (button?.id !== "emailEnquiry") {
      const bold = (value: string) => value.split(/\r?\n/).map(line => {
        const text = line.replaceAll("*", "").trim();
        return text ? "*" + text + "*" : "";
      }).join("\n");
      const service = bold(enquiry.project_type);
      const location = enquiry.location ? " in " + bold(enquiry.location) : "";
      const message = [
        "Hello Jay-Khar Constructions,",
        "Reaching out to you to request your service in " + service + location + ".",
        ...(enquiry.message ? ["Notes: " + bold(enquiry.message)] : []),
        "Call back at " + bold(enquiry.phone) + ".",
      ].join("\n\n");
      window.open(
        whatsapp + "?text=" + encodeURIComponent(message),
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    if (sending) return;
    setSending(true);
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      if (response.ok) {
        setStatus("Enquiry sent.");
      } else if (response.status >= 400 && response.status < 500) {
        const error = await response.json().catch(() => null);
        setStatus(error?.message ?? "Please check your enquiry details and try again.");
      } else {
        setStatus("Email is unavailable. Please try WhatsApp.");
      }
    } catch {
      setStatus("Connection failed. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="c-form reveal d1" onSubmit={submit} aria-busy={sending}>
      {children}
      <p className="quote-status" role="status">{status}</p>
      <p className="form-note">
        Or call us directly at <a href="tel:+919443370985">+91 94433 70985</a>.
      </p>
    </form>
  );
}
