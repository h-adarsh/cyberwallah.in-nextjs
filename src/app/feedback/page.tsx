import type { Metadata } from "next";
import { FeedbackForm } from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Student Feedback",
  description:
    "Share feedback, request missing cybersecurity terms, report bugs, or suggest UI improvements for Cyberwallah (cyberwallah.in).",
  alternates: {
    canonical: "https://cyberwallah.in/feedback",
  },
};

export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-10 pb-20 sm:px-6">
      <header className="mb-7 text-center">
        <span className="mb-4 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
          FEEDBACK
        </span>
        <h1 className="mb-3 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Share your feedback.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#9c9c9d] sm:text-base">
          Request missing terms, report bugs, or suggest improvements for Cyberwallah.
        </p>
      </header>

      <FeedbackForm idPrefix="feedback" source="feedback-page" />
    </div>
  );
}
