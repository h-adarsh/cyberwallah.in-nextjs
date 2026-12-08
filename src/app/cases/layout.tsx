import type { ReactNode } from "react";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";

export default function CasesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ReadingProgressBar />
      {children}
    </>
  );
}
