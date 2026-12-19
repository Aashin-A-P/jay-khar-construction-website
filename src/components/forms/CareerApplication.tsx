"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { careerFieldLimits, maxResumeBytes } from "@/config/form-limits";

export function CareerApplication({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = data.get("resume");

    if (resume instanceof File && resume.size > maxResumeBytes) {
      setStatus("Choose a resume no larger than 4 MB.");
      return;
    }

    setPending(true);
    setStatus("Sending your application…");

    try {
      const response = await fetch("/api/careers", { method: "POST", body: data });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setStatus(body?.message ?? "Unable to send your application. Please try WhatsApp.");
        return;
      }
      form.reset();
      setStatus("Your application was sent.");
    } catch {
      setStatus("Connection failed. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="career-application">
      <div className="career-actions">
        {children}
        <button
          className="btn btn-outline"
          type="button"
          aria-expanded={expanded}
          aria-controls="career-application-form"
          onClick={() => setExpanded(!expanded)}
        >
          Upload your resume
        </button>
      </div>
      <form
        id="career-application-form"
        className="c-form"
        onSubmit={submit}
        aria-busy={pending}
        hidden={!expanded}
      >
        <div className="row">
          <div className="field">
            <label htmlFor="applicant-name">Full name</label>
            <input id="applicant-name" name="name" autoComplete="name" maxLength={careerFieldLimits.name} required />
          </div>
          <div className="field">
            <label htmlFor="applicant-phone">Phone</label>
            <input id="applicant-phone" name="phone" type="tel" autoComplete="tel" maxLength={careerFieldLimits.phone} required />
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="applicant-email">Email</label>
            <input id="applicant-email" name="email" type="email" autoComplete="email" maxLength={careerFieldLimits.email} required />
          </div>
          <div className="field">
            <label htmlFor="applicant-role">Preferred role</label>
            <input id="applicant-role" name="preferred_area" maxLength={careerFieldLimits.preferred_area} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="applicant-resume">Resume (PDF, DOC, or DOCX, up to 4 MB)</label>
          <input id="applicant-resume" name="resume" type="file" accept=".pdf,.doc,.docx" required />
        </div>
        <button className="btn btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Send application"}
        </button>
        <p role="status">{status}</p>
      </form>
    </div>
  );
}
