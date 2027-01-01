import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { Ticks } from "@/components/Frame";
import { jobMarketCaseStudy as cs, profile } from "@/lib/content";

const path = "/work/job-market-pipeline";
const title = `${cs.title} — case study | ${profile.name}`;
const description = cs.summary;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  // A page's own openGraph replaces the one in the layout, so the image has to be named again.
  openGraph: { url: path, title, description, type: "website", images: "/opengraph-image" },
  twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
};

function ArrowLeft() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M13 8H3M7 4L3 8l4 4" />
    </svg>
  );
}

export default function JobMarketCaseStudy() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 sm:px-8">
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-faint transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft />
            Selected work
          </Link>
          <span className="label">Case study — {cs.index}</span>
        </div>
      </header>

      <main>
        <section className="graph-paper border-b border-line py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="label">{cs.context}</p>
              <h1 className="mt-4 font-mono text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
                {cs.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-[1.0625rem]">
                {cs.summary}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
                {cs.dataset.map((d) => (
                  <div
                    key={d.caption}
                    className="tick-host relative bg-surface px-5 py-5 sm:px-6 sm:py-6"
                  >
                    <Ticks />
                    <dd className="font-mono text-[1.5rem] font-semibold leading-none tabular-nums tracking-tight text-accent">
                      {d.value}
                    </dd>
                    <dt className="mt-3 border-t border-line pt-3 text-[0.8125rem] leading-snug text-muted">
                      {d.caption}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <Section index="01" title="Dataset & collection" lead={cs.methodLead}>
          <ol className="divide-y divide-line border border-line bg-surface">
            {cs.method.map((m, i) => (
              <li
                key={m.label}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-5 py-4 sm:px-6"
              >
                <span className="font-mono text-[0.8125rem] tabular-nums text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="w-24 shrink-0 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-ink">
                  {m.label}
                </span>
                <span className="min-w-0 flex-1 text-[0.875rem] leading-relaxed text-muted">
                  {m.detail}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          index="02"
          title="What the data shows"
          lead={cs.findingsLead}
        >
          <div className="tick-host relative border border-line bg-surface p-5 sm:p-6">
            <Ticks />
            <p className="label">Fig. A — funnel, share of rows first seen</p>
            <ul className="mt-5 space-y-4">
              {cs.funnel.map((f) => (
                <li key={f.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-mono text-[0.8125rem] text-ink">
                      {f.label}
                    </span>
                    <span className="font-mono text-[0.8125rem] tabular-nums text-muted">
                      {f.rows.toLocaleString("en-US")} · {f.pct}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-2.5 border border-line bg-surface-2/40"
                    role="img"
                    aria-label={`${f.label}: ${f.rows.toLocaleString("en-US")} rows, ${f.pct} percent`}
                  >
                    <div
                      className="h-full bg-accent/70"
                      style={{ width: `${f.pct}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <ol className="mt-6 grid gap-4 lg:grid-cols-3">
            {cs.findings.map((f, i) => (
              <Reveal
                as="li"
                key={f.title}
                delay={i * 0.06}
                className="tick-host relative border border-line bg-surface p-5 sm:p-6"
              >
                <Ticks />
                <p className="font-mono text-[1.75rem] font-semibold leading-none tabular-nums tracking-tight text-accent">
                  {f.stat}
                </p>
                <p className="mt-3 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-ink">
                  {f.title}
                </p>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
                  {f.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </Section>

        <Section index="03" title="Open question">
          <div className="tick-host relative border border-line-strong bg-surface p-5 sm:p-6">
            <Ticks />
            <p className="label text-accent">Provenance — unresolved</p>
            <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-muted">
              {cs.openQuestion}
            </p>
          </div>
        </Section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 sm:px-8">
            <Link
              href="/#work"
              className="inline-flex min-h-11 items-center gap-2 border border-line-strong px-5 font-mono text-[0.8125rem] tracking-tight text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ArrowLeft />
              Back to selected work
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.8125rem] text-faint transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Contact
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
