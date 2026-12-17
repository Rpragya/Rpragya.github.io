"use client";

import { useRef, useState, type FormEvent } from "react";
import { Mail, X } from "lucide-react";
import { profile } from "@/lib/content";

const formId = process.env.NEXT_PUBLIC_CONTACT_FORM_ID?.trim();
const endpoint = formId && /^[a-z0-9]+$/i.test(formId) ? `https://formspree.io/f/${formId}` : undefined;

export default function ContactForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const sending = useRef(false);
  const [state, setState] = useState<"ready" | "sending" | "sent" | "draft" | "error" | "busy">("ready");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const details = new FormData(form);
    for (const field of ["name", "email", "subject", "message"]) {
      const value = String(details.get(field) ?? "").trim();
      details.set(field, value);
      if (!value) {
        (form.elements.namedItem(field) as HTMLElement | null)?.focus();
        setState("error");
        return;
      }
    }

    if (!endpoint || (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "draft") {
      const body = `${details.get("message")}\n\nFrom ${details.get("name")}\n${details.get("email")}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(details.get("subject")))}&body=${encodeURIComponent(body)}`;
      setState("draft");
      return;
    }

    sending.current = true;
    setState("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: details,
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok) {
        form.reset();
        setState("sent");
      } else {
        setState(response.status === 429 ? "busy" : "error");
      }
    } catch {
      setState("error");
    } finally {
      sending.current = false;
    }
  }

  return <>
    <button className="button button-silver contact-cta" type="button" aria-haspopup="dialog" onClick={() => {
      if (!sending.current) setState("ready");
      dialog.current?.showModal();
    }}><Mail size={18} />Write a note</button>
    <dialog className="contact-book" ref={dialog} aria-labelledby="contact-book-title" data-native-cursor
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="contact-book-spread">
        <button type="button" className="contact-book-close" aria-label="Close contact form" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <div className="contact-book-cover">
          <Mail size={28} strokeWidth={1.2} aria-hidden="true" />
          <h2 id="contact-book-title">Drop me <em>a line.</em></h2>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <form className="contact-book-page" onSubmit={submit} onInput={() => {
          if (!sending.current && state !== "ready") setState("ready");
        }}>
          <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Subject<input name="subject" required maxLength={140} /></label>
          <label>Message<textarea name="message" rows={4} required maxLength={1200} /></label>
          <div className="contact-book-actions">
            <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : endpoint ? "Send message" : "Open email draft"}</button>
            {endpoint && (state === "error" || state === "busy") && <button type="submit" value="draft" className="contact-draft">Open email draft</button>}
          </div>
          <p className="contact-book-status" role="status">
            {state === "sent" && "Your message was sent."}
            {state === "draft" && "Send the prepared draft from your email app."}
            {state === "busy" && "Too many messages right now. Try again in a minute or open an email draft."}
            {state === "error" && "Check your details and try again, or email me directly."}
          </p>
        </form>
      </div>
    </dialog>
  </>;
}
