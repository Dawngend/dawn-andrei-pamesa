import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { getPosts } from "@/lib/blog";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: `404 | ${profile.name}`,
};

export default function NotFound() {
  return (
    <>
      <Nav showBlog={getPosts().some(({ draft }) => !draft)} />
      <main className="border-b border-line pt-[var(--nav-h)]">
        <div className="graph-paper py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h1 className="font-mono text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
              404
            </h1>
            <p className="mt-5 leading-relaxed text-muted">This page could not be found.</p>
            <Link
              href="/#work"
              className="mt-5 inline-flex min-h-11 items-center gap-2 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-faint transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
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
              Selected work
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
