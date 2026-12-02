import Link from "next/link";
import { ArrowRight, MessageSquarePlus } from "lucide-react";
import { CyberwallahLogo } from "@/components/CyberwallahLogo";

export function SiteFooter() {
  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: "var(--color-void-black)",
        borderColor: "#1b1c1e",
      }}
    >
      <div className="mx-auto w-full px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <CyberwallahLogo compact />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#d4d4d8]">
              Your one-stop cybersecurity learning hub—built for beginners,
              college exam prep, and aspiring security engineers.
            </p>
          </div>

          <p className="font-mono text-xs text-[#6a6b6c] md:text-center">
            © 2026 Cyberwallah
          </p>

          <div className="ray-card-edge flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:max-w-lg">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-white">
                <MessageSquarePlus className="h-4 w-4 text-[#ff3d8b]" aria-hidden="true" />
                <span>Want to help us improve cyberwallah.in?</span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#9c9c9d]">
                Share feedback, missing terms, or case study requests with us.
              </p>
            </div>
            <Link
              href="/feedback"
              className="ray-btn-mist inline-flex min-h-[40px] shrink-0 items-center gap-1.5 px-4 text-xs font-medium sm:text-sm"
            >
              <span>Give Feedback</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
