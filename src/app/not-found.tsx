import Link from "next/link";
import { ArrowLeft, BookOpen, ShieldAlert } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-32 pb-20 text-center sm:px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2f3031] bg-[#111214]">
        <ShieldAlert className="h-6 w-6 text-[#ff3d8b]" aria-hidden="true" />
      </span>

      <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#22d3ee]">
        404 · Page Not Found
      </p>

      <h1 className="mt-2 text-3xl font-normal tracking-tight text-white sm:text-4xl">
        This security route does not exist
      </h1>

      <p className="mt-3 max-w-lg text-[15px] leading-[1.68] text-[#d4d4d8]">
        The page you requested may have moved or the URL may contain a typo. Jump back into the
        A–Z dictionary or the OWASP Top 10 guides below.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/dictionary"
          className="ray-btn-mist inline-flex min-h-[40px] items-center gap-2 px-5 text-sm font-medium"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Browse Dictionary</span>
        </Link>
        <Link
          href="/"
          className="ray-btn-dark inline-flex min-h-[40px] items-center gap-2 px-5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back Home</span>
        </Link>
      </div>
    </div>
  );
}
