"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="17" r="3" fill="var(--color-cream)" />
          <circle cx="18" cy="7" r="3" fill="var(--color-accent)" />
          <path d="M8.4 14.8 15.6 9.2" stroke="var(--color-cream)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-tight">
        AllStuff<span className="text-accent">Data</span>
      </span>
    </Link>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition ${
        active ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}

export function TopBar() {
  const pathname = usePathname();
  const onLesson = /^\/(?!curriculum$)[^/]+\/[\w-]+$/.test(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1680px] items-center gap-3 px-4 lg:px-6">
        <Logo />

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          <NavLink href="/foundations/1" label="Learn" active={onLesson} />
          <NavLink href="/curriculum" label="Curriculum" active={pathname === "/curriculum"} />
          <NavLink href="/labs" label="Labs" active={pathname.startsWith("/labs")} />
          <span className="cursor-default rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted/60">
            Practice
            <span className="ml-1.5 rounded bg-line/60 px-1 py-px font-mono text-[9px] uppercase tracking-wide text-muted">
              soon
            </span>
          </span>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-lg border border-good/30 bg-good/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-good sm:flex">
            free · no account
          </span>
          <div className="hidden items-center gap-2 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-muted xl:flex">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              disabled
              placeholder="Search lessons…"
              aria-label="Search lessons (coming soon)"
              className="w-40 bg-transparent text-[12.5px] outline-none placeholder:text-muted/70"
            />
            <kbd className="rounded border border-line px-1 font-mono text-[10px] text-muted/70">⌘K</kbd>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
