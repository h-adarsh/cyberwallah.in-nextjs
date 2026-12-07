"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageSquarePlus,
  Send,
  User,
} from "lucide-react";

const FEEDBACK_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_FEEDBACK_WEBHOOK_URL?.trim() || "";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "9ac05b39-2702-4022-b8e2-6fd1ebbbb479";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setSuccessMessage(null);

    if (lastSubmittedAt && Date.now() - lastSubmittedAt < 10_000) {
      setErrorMessage("Please wait a few seconds before sending another message.");
      return;
    }

    const trimmedName = name.replace(/[\x00-\x1F\x7F]+/g, " ").trim().slice(0, 80);
    const trimmedEmail = email.trim().slice(0, 120);
    const trimmedMessage = message
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
      .trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address so we can reply.");
      return;
    }
    if (trimmedMessage.length < 5 || trimmedMessage.length > 2500) {
      setErrorMessage("Please write a message between 5 and 2500 characters.");
      return;
    }
    if (botcheck || website.trim().length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = FEEDBACK_WEBHOOK_URL || WEB3FORMS_ENDPOINT;
      const payload = FEEDBACK_WEBHOOK_URL
        ? {
            type: "contact",
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            source: "contact-page",
            website: "",
          }
        : {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `[Cyberwallah Contact] from ${trimmedName}`,
            from_name: "cyberwallah.in Contact",
            replyto: trimmedEmail,
            type: "contact",
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            source: "contact-page",
            botcheck: false,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = (await response.json()) as { success?: boolean; message?: string };
      } catch {
        data = null;
      }

      if (!response.ok || (data && data.success === false)) {
        setErrorMessage(
          data?.message ?? "Could not send your message right now. Please try again.",
        );
        return;
      }

      setLastSubmittedAt(Date.now());
      setSuccessMessage(
        `Thank you, ${trimmedName}! Your message has been sent to Cyberwallah.`,
      );
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setErrorMessage("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7">
      <div className="mb-6 flex items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#18181b] ring-1 ring-white/10">
          <MessageSquarePlus className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
        </span>
        <div>
          <h2 id="contact-form-heading" className="text-lg font-medium text-white">
            Send a Message
          </h2>
          <p className="text-xs text-[#9c9c9d]">
            We&apos;ll reply directly to your email address.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-heading"
        className="space-y-4"
        noValidate
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-medium text-white">
              Name <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
            </label>
            <div className="relative mt-1.5">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6a6b6c]"
                aria-hidden="true"
              />
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="ray-input min-h-[42px] w-full py-2 pr-3 pl-10 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-medium text-white">
              Email <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
            </label>
            <div className="relative mt-1.5">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6a6b6c]"
                aria-hidden="true"
              />
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="ray-input min-h-[42px] w-full py-2 pr-3 pl-10 text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-[13px] font-medium text-white">
            Message <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            maxLength={2500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="YouTube collaboration, sponsorship, or general inquiry..."
            className="ray-input mt-1.5 w-full resize-y px-3.5 py-2.5 text-sm leading-relaxed"
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-[#e5484d]/40 bg-[#2a1216] p-3 text-[13px] text-[#ffb4b4]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e5484d]" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-lg border border-[#59d499]/35 bg-[#10261b] p-3 text-[13px] text-[#bbf7d0]"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#59d499]" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="ray-btn-mist inline-flex min-h-[42px] w-full items-center justify-center gap-2 px-5 text-sm font-medium disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Sending Message..." : "Send Message"}</span>
        </button>
      </form>
    </div>
  );
}
