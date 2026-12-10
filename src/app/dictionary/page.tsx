import type { Metadata } from "next";
import { DictionaryExplorer } from "@/components/DictionaryExplorer";
import { GLOSSARY_TERMS } from "@/data/glossary";

export const metadata: Metadata = {
  title: "A–Z Cybersecurity & Networking Dictionary",
  description: `Browse and search ${GLOSSARY_TERMS.length} cybersecurity and networking terms from A to Z with plain-English explanations, real-world use cases, flashcards, and exam trap comparisons.`,
  alternates: {
    canonical: "https://cyberwallah.in/dictionary",
  },
};

export default function DictionaryPage() {
  return (
    <div>
      <header className="mx-auto w-full px-4 pt-24 pb-2 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-5xl">
            Cybersecurity &amp; Networking Dictionary
          </h1>
          <p className="mt-3 text-[15px] leading-[1.68] text-[#d4d4d8] sm:text-base">
            Search {GLOSSARY_TERMS.length} terms from A to Z, open any card for a
            quick popup summary, or switch to Flashcard Revision and Exam Traps.
          </p>
        </div>
      </header>

      <DictionaryExplorer />
    </div>
  );
}
