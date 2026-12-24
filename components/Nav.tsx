"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { resumeHref, sections } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

const sectionsWithBlog = [...sections, { id: "blog", label: "Blog" }] as const;

export default function Nav({ showBlog }: { showBlog: boolean }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (menuRef.current) menuRef.current.open = false;
  }

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section spy — the last heading whose top has crossed the nav line wins.
  useEffect(() => {
    if (!isHome) return;
    const ids = sections.map((s) => s.id);

    const spy = () => {
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, [isHome]);

  const current = isHome ? active : "blog";
  const links = (showBlog ? sectionsWithBlog : sections).map(({ id, label }) => ({
    id,
    label,
    href: id === "blog" ? "/blog" : `${isHome ? "" : "/"}#${id}`,
    isActive: id === current,
  }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-bg/60 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Section navigation"
        className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href={isHome ? "#top" : "/"}
          className="group flex h-11 min-w-0 items-center gap-2.5 font-mono text-[0.8125rem] tracking-tight text-ink"
        >
          <span className="relative grid h-11 w-11 shrink-0 place-items-center">
            <span className="relative grid h-8 w-8 place-items-center bg-accent text-[0.8125rem] font-bold text-accent-ink">
              D
              <span className="tick tick-tl !border-accent-ink/60" />
              <span className="tick tick-br !border-accent-ink/60" />
            </span>
          </span>
          <span className="truncate font-semibold">
            Dawn Andrei Pamesa
          </span>
        </a>

        <div className="flex items-center gap-1.5 max-md:shrink-0 sm:gap-2">
          <ul className="hidden items-center gap-0.5 md:flex">
            {links.map(({ id, label, href, isActive }) => (
              <li key={id}>
                <a
                  href={href}
                  aria-current={isActive ? (pathname === href ? "page" : "location") : undefined}
                  className={`relative block px-3 py-1.5 font-mono text-[0.75rem] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-faint hover:text-ink"
                  }`}
                >
                  {label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                    />
                  ) : null}
                </a>
              </li>
            ))}
            <li>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer noopener"
                className="flex min-h-11 items-center px-3 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-faint transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Resume
              </a>
            </li>
          </ul>

          <details ref={menuRef} className="group md:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center border border-line px-3 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <div className="absolute inset-x-0 top-full border-y border-line bg-bg px-5 py-2">
              <ul>
                {links.map(({ id, label, href, isActive }) => (
                  <li key={id}>
                    <a
                      href={href}
                      aria-current={isActive ? (pathname === href ? "page" : "location") : undefined}
                      onClick={closeMenu}
                      className={`flex min-h-11 items-center font-mono text-[0.875rem] uppercase tracking-[0.08em] ${
                        isActive ? "text-accent" : "text-ink"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={closeMenu}
                    className="flex min-h-11 items-center font-mono text-[0.875rem] uppercase tracking-[0.08em] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </div>
          </details>

          <ThemeToggle />
        </div>
      </nav>

      {/* Read-progress hairline */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
    </header>
  );
}
