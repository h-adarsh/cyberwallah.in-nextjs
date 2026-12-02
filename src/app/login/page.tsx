import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FeedbackForm } from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Student Feedback",
  description:
    "Share feedback, state/location, and improvement ideas for Cyberwallah (cyberwallah.in). Student Sign In opens in a later phase—everything is open without login right now.",
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-28 pb-12 sm:px-6 sm:pb-16">
      <div className="mb-5">
        <Link
          href="/dictionary"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9c9c9d] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Dictionary</span>
        </Link>
      </div>

      <FeedbackForm idPrefix="page" showPhaseNotice source="sign-in-page" />
    </div>
  );
}
