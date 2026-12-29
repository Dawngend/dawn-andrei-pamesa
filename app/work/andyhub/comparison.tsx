"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Ticks } from "@/components/Frame";
import styles from "./study-sheet.module.css";

const sourceSlide = "8 true positives, 2 false positives, 4 false negatives.";
const endpointClass =
  "min-h-11 border border-line-strong px-3 font-mono text-[0.8125rem] text-ink hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const sheetClass = "grid min-w-0 content-start gap-4 border border-line-strong p-5 sm:p-7";

export default function Comparison({ reviewerNote }: { reviewerNote: ReactNode }) {
  const [split, setSplit] = useState(50);
  const valueText = split === 0 ? "Before only" : split === 100 ? "After only" : `${split}% After`;

  return (
    <figure>
      <figcaption className="mb-3 flex flex-wrap items-baseline gap-x-3 text-ink">
        <span className="font-mono text-[0.8125rem] text-accent">Fig. 01</span>
        <span className="font-mono font-semibold">Precision and recall</span>
      </figcaption>
      <div className={styles.comparisonText}>
        <h2 className="font-mono font-semibold">Before · Source slide</h2>
        <p>{sourceSlide}</p>
        <h2 className="mt-4 font-mono font-semibold">After · Reviewer note</h2>
        {reviewerNote}
      </div>
      <div className={styles.comparison} style={{ "--split": `${split}%` } as CSSProperties}>
        <div className="relative grid" aria-hidden="true">
          <div className={`${sheetClass} ${styles.before} bg-surface text-ink`}>
            <p className="font-mono text-sm font-semibold">Before · Source slide</p>
            <p className="max-w-xs text-base leading-relaxed">{sourceSlide}</p>
          </div>
          <div className={`${sheetClass} ${styles.after} bg-accent-soft text-ink`}>
            <p className="font-mono text-sm font-semibold">After · Reviewer note</p>
            {reviewerNote}
          </div>
          <Ticks />
          <span className={styles.divider} />
        </div>
        <div className={styles.rail}>
          <label htmlFor="andyhub-split" className="sr-only">Before and after comparison</label>
          <input
            id="andyhub-split"
            className={styles.slider}
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
            aria-valuetext={valueText}
            aria-describedby="andyhub-compare-help"
          />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <button type="button" className={endpointClass} aria-pressed={split === 0} onClick={() => setSplit(0)}>
            Show Before
          </button>
          <button type="button" className={endpointClass} aria-pressed={split === 100} onClick={() => setSplit(100)}>
            Show After
          </button>
          <p id="andyhub-compare-help" className="w-full text-sm leading-relaxed text-muted sm:order-first sm:w-auto sm:flex-1">
            Drag the handle below the comparison, or use the buttons to read either state in full.
          </p>
        </div>
      </div>
    </figure>
  );
}
