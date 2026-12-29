import type { Metadata } from "next";
import Link from "next/link";
import { Ticks } from "@/components/Frame";
import Section from "@/components/Section";
import { profile } from "@/lib/content";
import Comparison from "./comparison";
import styles from "./study-sheet.module.css";

const path = "/work/andyhub";
const title = `Andy's Hub case study | ${profile.name}`;
const description =
  "A worked example of how one source slide can be studied as a note, a practice question, and a flashcard.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

function ReviewerMath() {
  return (
    <div className="space-y-2 font-mono text-sm leading-relaxed tabular-nums">
      <p>Precision = 8 / (8 + 2) = 80%.</p>
      <p>Recall = 8 / (8 + 4) ≈ 66.7%.</p>
    </div>
  );
}

export default function AndyHubCaseStudy() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-6 py-3 sm:px-8">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-faint hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M13 8H3m4-4L3 8l4 4" />
            </svg>
            Selected work
          </Link>
          <a
            href="https://andyhub.org"
            className="inline-flex min-h-11 items-center font-mono text-[0.8125rem] text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            andyhub.org
          </a>
        </div>
      </header>

      <main>
        <section className="graph-paper border-b border-line py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <h1 className="font-mono text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              Andy&apos;s Hub
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              Andy&apos;s Hub is an AI study reviewer. This worked example shows
              three ways to study one source slide. It is not a live generation run.
            </p>
            <div className="mt-9">
              <Comparison reviewerNote={<ReviewerMath />} />
            </div>
          </div>
        </section>

        <Section index="02" title="One source, three study formats">
          <figure
            tabIndex={0}
            aria-labelledby="study-sheet-caption"
            className="graph-paper-major relative border border-line-strong bg-accent-soft p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-7"
          >
            <Ticks />
            <figcaption
              id="study-sheet-caption"
              className="mb-5 border-b border-line-strong pb-3 font-mono text-[0.8125rem] text-ink sm:mb-8"
            >
              <span className="mr-3 text-accent">Fig. 02</span>
              Precision and recall
            </figcaption>
            <div className={styles.stack}>
              <section className={`${styles.note} border border-accent bg-accent p-5 text-accent-ink`}>
                <h3 className="mb-4 border-b border-current/40 pb-3 font-mono font-semibold">Note</h3>
                <ReviewerMath />
                <p className="mt-4 text-sm leading-relaxed">
                  Precision checks flagged items. Recall checks actual positives.
                </p>
              </section>
              <section className={`${styles.practice} border border-line-strong bg-surface p-5 text-ink`}>
                <h3 className="mb-4 border-b border-line pb-3 font-mono font-semibold">Practice</h3>
                <p className="text-base leading-relaxed">Which measure drops when the model misses more positives?</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="mb-1 block font-mono text-xs text-accent">Answer</span>
                  Recall.
                </p>
              </section>
              <section className={`${styles.flashcard} border border-line-strong bg-surface p-5 text-ink`}>
                <h3 className="mb-4 border-b border-line pb-3 font-mono font-semibold">Flashcard</h3>
                <p className="text-base leading-relaxed">What is the denominator for precision?</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="mb-1 block font-mono text-xs text-accent">Answer</span>
                  All predicted positives (true positives + false positives).
                </p>
              </section>
            </div>
          </figure>
        </Section>
      </main>
    </>
  );
}
