"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";

interface FeedbackFormProps {
  idPrefix?: string;
  compact?: boolean;
  showPhaseNotice?: boolean;
  source?: string;
}

const FEEDBACK_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_FEEDBACK_WEBHOOK_URL?.trim() || "";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
  "9ac05b39-2702-4022-b8e2-6fd1ebbbb479";

function subscribeSearch(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getSearchSnapshot(): string {
  return window.location.search;
}

function getServerSearchSnapshot(): string {
  return "";
}

export function FeedbackForm({
  idPrefix = "feedback",
  compact = false,
  showPhaseNotice = false,
  source,
}: FeedbackFormProps) {
  const urlSearch = useSyncExternalStore(
    subscribeSearch,
    getSearchSnapshot,
    getServerSearchSnapshot,
  );
  const initialTopic = useMemo(() => {
    const raw = new URLSearchParams(urlSearch).get("topic");
    return raw ? raw.trim().slice(0, 120) : "";
  }, [urlSearch]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [draftMessage, setDraftMessage] = useState<string | null>(null);
  const [website, setWebsite] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  const message =
    draftMessage ??
    (initialTopic
      ? `Please add or expand a cybersecurity guide on: ${initialTopic}`
      : "");

  const nameId = `${idPrefix}-name`;
  const ageId = `${idPrefix}-age`;
  const locationId = `${idPrefix}-location`;
  const messageId = `${idPrefix}-message`;
  const headingId = `${idPrefix}-heading`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage(null);
    setSuccessMessage(null);

    if (lastSubmittedAt && Date.now() - lastSubmittedAt < 10_000) {
      setErrorMessage("Please wait a few seconds before sending another feedback note.");
      return;
    }

    const trimmedName = name.replace(/[\x00-\x1F\x7F]+/g, " ").trim().slice(0, 80);
    const trimmedAge = age.trim();
    const parsedAge = trimmedAge ? Number.parseInt(trimmedAge, 10) : undefined;
    const trimmedLocation = location.replace(/[\x00-\x1F\x7F]+/g, " ").trim().slice(0, 120);
    const trimmedMessage = message.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "").trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (
      trimmedAge &&
      (!Number.isInteger(parsedAge) || (parsedAge as number) < 8 || (parsedAge as number) > 110)
    ) {
      setErrorMessage("Please enter a valid age between 8 and 110.");
      return;
    }
    if (trimmedMessage.length < 5 || trimmedMessage.length > 2000) {
      setErrorMessage(
        "Please share between 5 and 2000 characters of feedback for cyberwallah.in.",
      );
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
            name: trimmedName,
            age: parsedAge,
            location: trimmedLocation || undefined,
            message: trimmedMessage,
            source: source ?? (compact ? "footer" : "feedback-page"),
            topic: initialTopic || undefined,
            website: "",
          }
        : {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Cyberwallah Feedback from ${trimmedName}${trimmedLocation ? ` (${trimmedLocation})` : ""}`,
            from_name: "cyberwallah.in Feedback",
            name: trimmedName,
            age: parsedAge,
            location: trimmedLocation || undefined,
            message: trimmedMessage,
            source: source ?? (compact ? "footer" : "feedback-page"),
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
        setErrorMessage(data?.message ?? "Could not submit feedback right now. Please try again.");
        return;
      }

      setLastSubmittedAt(Date.now());
      setSuccessMessage(
        `Thank you, ${trimmedName}! Your feedback for cyberwallah.in has been sent.`,
      );
      setName("");
      setAge("");
      setLocation("");
      setDraftMessage("");
      setWebsite("");
    } catch {
      setErrorMessage("Network error while sending feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={
        compact
          ? "rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6"
          : "rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7"
      }
    >
      <div className={compact ? "mb-4 flex items-center gap-3" : "mb-6 flex items-center gap-3.5"}>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#18181b] ring-1 ring-white/10">
          <MessageSquarePlus className="h-5 w-5 text-[#ff3d8b]" aria-hidden="true" />
        </span>
        <div>
          <h2
            id={headingId}
            className={
              compact
                ? "text-lg font-medium tracking-tight text-white"
                : "text-xl font-medium tracking-tight text-white sm:text-2xl"
            }
          >
            Share Your Feedback for cyberwallah.in
          </h2>
          <p className="text-[13px] text-[#d4d4d8]">
            Tell us where you&apos;re learning from and how we can make Cyberwallah better.
          </p>
        </div>
      </div>

      {showPhaseNotice && (
        <div className="mb-6 rounded-xl border border-[#242527] bg-[#111214] p-4 text-sm leading-relaxed text-[#d4d4d8]">
          <p className="flex items-center gap-1.5 font-medium text-white">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
            Student Sign In Opens Later — Everything Is Free &amp; Open Right Now
          </p>
          <p className="mt-1.5 text-[13px] text-[#9c9c9d]">
            Since Cyberwallah is in its starting phase, student accounts are not required or enabled yet. Have an idea, missing cybersecurity term, or suggestion? Drop it below!
          </p>
        </div>
      )}

      <form
        noValidate
        aria-labelledby={headingId}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {/* Hidden Web3Forms botcheck honeypot */}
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

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor={nameId} className="block text-[13px] font-medium text-white">
              Name <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
            </label>
            <div className="relative mt-1.5">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6a6b6c]"
                aria-hidden="true"
              />
              <input
                id={nameId}
                name="name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="ray-input min-h-[42px] w-full py-2 pr-3 pl-10 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor={ageId} className="block text-[13px] font-medium text-white">
              Age <span className="text-xs font-normal text-[#9c9c9d]">(optional)</span>
            </label>
            <input
              id={ageId}
              name="age"
              type="number"
              min={8}
              max={110}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 20"
              className="ray-input mt-1.5 min-h-[42px] w-full px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor={locationId} className="block text-[13px] font-medium text-white">
            State / Country <span className="text-xs font-normal text-[#9c9c9d]">(optional)</span>
          </label>
          <div className="relative mt-1.5">
            <MapPin
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6a6b6c]"
              aria-hidden="true"
            />
            <input
              id={locationId}
              name="location"
              type="text"
              maxLength={120}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City or State (e.g. Maharashtra, Delhi, Karnataka, California)"
              className="ray-input min-h-[42px] w-full py-2 pr-3 pl-10 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor={messageId} className="block text-[13px] font-medium text-white">
            Feedback <span aria-hidden="true" className="text-[#ff3d8b]">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={compact ? 3 : 4}
            maxLength={2000}
            value={message}
            onChange={(e) => setDraftMessage(e.target.value)}
            placeholder="Request a missing term, diagram, OWASP correction, or UI improvement..."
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
          <span>{submitting ? "Sending Feedback..." : "Submit Feedback"}</span>
        </button>
      </form>
    </div>
  );
}
