import type { ReactNode } from "react";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";

export default function StandardsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ReadingProgressBar />
      {children}
    </>
  );
}
