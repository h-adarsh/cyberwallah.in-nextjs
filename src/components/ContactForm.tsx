"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  User,
} from "lucide-react";

const FEEDBACK_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_FEEDBACK_WEBHOOK_URL?.trim() || "";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "9ac05b39-2702-4022-b8e2-6fd1ebbbb479";

const INQUIRY_TOPICS = [
  "General Inquiry",
  "Collaboration / Sponsorship",
  "Technical Correction",
  "Platform Feedback",
] as const;

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>("General Inquiry");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage(null);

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

    // Silently ignore honeypot bot submissions
    if (website.trim().length > 0) {
      setSubmittedName(trimmedName);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = FEEDBACK_WEBHOOK_URL || WEB3FORMS_ENDPOINT;
      const payload = FEEDBACK_WEBHOOK_URL
        ? {
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            source: "contact-page",
            website: "",
          }
        : {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `[Cyberwallah Contact · ${topic}] from ${trimmedName}`,
            from_name: "cyberwallah.in Contact",
            replyto: trimmedEmail,
            name: trimmedName,
            email: trimmedEmail,
            topic,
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
          data?.message ?? "Could not send your message right now. Please try email directly.",
        );
        return;
      }

      setLastSubmittedAt(Date.now());
      setSubmittedName(trimmedName);
      setName("");
      setEmail("");
      setTopic("General Inquiry");
      setMessage("");
      setWebsite("");
    } catch {
      setErrorMessage("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedName) {
    return (
      <div className="rounded-2xl border border-[#2a2c30] bg-[#121212] p-6 sm:p-8">
        <div className="rounded-xl border border-[#59d499]/35 bg-[#59d499]/[0.07] p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#59d499]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-lg font-semibold text-white">Message received</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4d8]">
                Thanks, <strong className="text-white">{submittedName}</strong>! Your note has
                been delivered to the Cyberwallah team. We typically reply within 24–48 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedName(null)}
                className="mt-5 inline-flex min-h-[38px] items-center rounded-lg border border-[#2f3031] bg-[#1E1E1E] px-4 text-xs font-medium text-white transition hover:border-[#22d3ee]/50"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#2a2c30] bg-[#121212] p-6 sm:p-8">
      <div className="mb-6 border-b border-[#1f2023] pb-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#22d3ee]">
          Send a Direct Message
        </p>
        <h2 className="mt-1.5 text-xl font-medium text-white sm:text-2xl">
          Start a conversation
        </h2>
        <p className="mt-1 text-sm text-[#9c9c9d]">
          Fill out the form below and we&apos;ll get back to your inbox.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Honeypot field */}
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[13px] font-medium text-white"
            >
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
                className="w-full min-h-[42px] rounded-lg border border-[#2a2c30] bg-[#1E1E1E] py-2 pr-3 pl-10 text-sm text-white placeholder-[#6a6b6c] outline-none transition focus:border-[#22d3ee]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-[13px] font-medium text-white"
            >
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
                className="w-full min-h-[42px] rounded-lg border border-[#2a2c30] bg-[#1E1E1E] py-2 pr-3 pl-10 text-sm text-white placeholder-[#6a6b6c] outline-none transition focus:border-[#22d3ee]"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-[13px] font-medium text-white"
          >
            Inquiry Topic
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value as InquiryTopic)}
            className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#2a2c30] bg-[#1E1E1E] px-3.5 py-2 text-sm text-white outline-none transition focus:border-[#22d3ee]"
          >
            {INQUIRY_TOPICS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-[13px] font-medium text-white"
          >
            Message <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what you're working on, which guide needs a technical update, or how we can collaborate..."
            className="mt-1.5 w-full resize-y rounded-lg border border-[#2a2c30] bg-[#1E1E1E] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder-[#6a6b6c] outline-none transition focus:border-[#22d3ee]"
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

        <button
          type="submit"
          disabled={submitting}
          className="ray-btn-mist inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-6 text-sm font-medium disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
