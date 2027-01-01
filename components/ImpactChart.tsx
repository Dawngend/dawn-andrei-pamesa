"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { impactBars } from "@/lib/content";
import CountUp from "./CountUp";

const GRIDLINES = [25, 50, 75];

/** Blueprint hatch used inside every bar fill. */
function Hatch({ id }: { id: string }) {
  return (
    <pattern
      id={id}
      width="4"
      height="12"
      patternUnits="userSpaceOnUse"
      patternTransform="skewX(-20)"
    >
      <rect width="4" height="12" fill="var(--accent)" />
      <rect width="1" height="12" fill="var(--accent-ink)" opacity="0.22" />
    </pattern>
  );
}

function Track({
  value,
  max,
  index,
  active,
}: {
  value: number;
  max: number;
  index: number;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const pct = (value / max) * 100;
  const patternId = `hatch-${index}`;

  return (
    <svg
      viewBox="0 0 100 12"
      preserveAspectRatio="none"
      className="h-7 w-full"
      aria-hidden="true"
    >
      <defs>
        <Hatch id={patternId} />
      </defs>

      <rect
        x="0"
        y="0"
        width="100"
        height="12"
        fill="var(--surface-2)"
        stroke="var(--line)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />

      {GRIDLINES.map((g) => (
        <line
          key={g}
          x1={g}
          y1="0"
          x2={g}
          y2="12"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="2 3"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      <motion.rect
        x="0"
        y="0"
        height="12"
        fill={`url(#${patternId})`}
        style={{ transformOrigin: "left" }}
        initial={reduced ? { width: pct } : { width: pct, scaleX: 0.85 }}
        animate={active ? { width: pct, scaleX: 1 } : { width: pct, scaleX: 0.85 }}
        transition={{
          duration: reduced ? 0 : 0.85,
          delay: reduced ? 0 : 0.12 + index * 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* Leading edge — the drafting "measured to here" mark. */}
      <motion.line
        y1="-1"
        y2="13"
        stroke="var(--accent)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={reduced ? { x1: pct, x2: pct } : { x1: pct * 0.85, x2: pct * 0.85 }}
        animate={active ? { x1: pct, x2: pct } : { x1: pct * 0.85, x2: pct * 0.85 }}
        transition={{
          duration: reduced ? 0 : 0.85,
          delay: reduced ? 0 : 0.12 + index * 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </svg>
  );
}

export default function ImpactChart() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="label">Fig. 02 — pages really losing traffic, in the top 1,000</span>
        <span className="font-mono text-[0.8125rem] text-faint">
          scale: 0–100%
        </span>
      </div>

      <ul className="mt-5 space-y-5">
        {impactBars.map((bar, i) => (
          <li
            key={`${bar.project}-${bar.metric}`}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2 sm:grid-cols-[minmax(9.5rem,14rem)_1fr_4.25rem] sm:items-center"
          >
            <div className="min-w-0 sm:pr-2">
              <p className="truncate font-mono text-[0.8125rem] text-ink">
                {bar.project}
              </p>
              <p className="mt-0.5 text-[0.8125rem] leading-tight text-faint">
                {bar.metric}
              </p>
            </div>

            <p className="justify-self-end font-mono text-[1.0625rem] tabular-nums text-accent sm:order-3 sm:justify-self-end">
              <CountUp
                to={bar.value}
                decimals={1}
                duration={0.9}
                delay={0.12 + i * 0.1}
              />
              %
            </p>

            <div className="col-span-2 sm:col-span-1 sm:order-2">
              <Track value={bar.value} max={100} index={i} active={inView} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 sm:grid sm:grid-cols-[minmax(9.5rem,14rem)_1fr_4.25rem] sm:gap-x-4">
        <span className="hidden sm:block" />
        <div className="flex justify-between font-mono text-[0.8125rem] text-faint">
          {[0, 25, 50, 75, 100].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <span className="hidden sm:block" />
      </div>
    </div>
  );
}
