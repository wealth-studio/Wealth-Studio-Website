"use client";

import { useEffect, useState, useTransition, type FormEvent } from "react";

type Result = { error?: string; message?: string };

export function ContactForm() {
  const [startedAt, setStartedAt] = useState("");
  const [status, setStatus] = useState<{ text: string; kind: "success" | "error" | "" }>({ text: "", kind: "" });
  const [pending, startTransition] = useTransition();

  useEffect(() => setStartedAt(String(Date.now())), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus({ text: "Sending your message…", kind: "" });
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const result = await response.json() as Result;
        if (!response.ok) throw new Error(result.error ?? "Your message could not be sent. Please try again.");
        setStatus({ text: result.message ?? "Thanks — your message has been received.", kind: "success" });
        form.reset();
        setStartedAt(String(Date.now()));
      } catch (error) {
        setStatus({ text: error instanceof Error ? error.message : "Your message could not be sent. Please try again.", kind: "error" });
      }
    });
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-field"><label htmlFor="contact-name">Full name</label><input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={120} required /></div>
      <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
      <div className="form-field form-field-wide"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" minLength={3} maxLength={160} required /></div>
      <div className="form-field form-field-wide"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={5000} required /></div>
      <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <input type="hidden" name="startedAt" value={startedAt} readOnly />
      <div className="form-submit-row">
        <button className="button button-navy" type="submit" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}<span aria-hidden="true">↗</span></button>
        <p className={`form-status${status.kind ? ` is-${status.kind}` : ""}`} role="status" aria-live="polite">{status.text}</p>
      </div>
    </form>
  );
}
