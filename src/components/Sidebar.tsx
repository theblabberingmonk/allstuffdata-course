"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { tracks } from "@/content";
import { isLessonComplete, totalCompletedCount, trackCompletedCount, useProgress } from "@/lib/progress";

function Check() {
  return (
    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-good/15">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="var(--color-good)" strokeWidth="3.4">
        <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const progress = useProgress();
  const done = totalCompletedCount(progress);

  const activeTrack = pathname.split("/")[1] ?? "";
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    activeTrack ? { [activeTrack]: true } : { foundations: true },
  );

  useEffect(() => {
    if (!activeTrack) return;
    setOpen((prev) => (prev[activeTrack] ? prev : { ...prev, [activeTrack]: true }));
  }, [activeTrack]);

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[284px] shrink-0 flex-col border-r border-line bg-cream/50 lg:flex">
      <div className="flex items-center justify-between px-5 pb-2 pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Curriculum</span>
        <Link href="/curriculum" className="font-mono text-[10px] text-muted transition hover:text-ink">
          all tracks ↗
        </Link>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        {tracks.map((track) => {
          const isOpen = Boolean(open[track.slug]);
          const doneHere = trackCompletedCount(progress, track.slug);
          return (
            <div key={track.slug} className="mb-0.5">
              <button
                type="button"
                onClick={() => setOpen((prev) => ({ ...prev, [track.slug]: !prev[track.slug] }))}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left transition hover:bg-paper/70"
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  className={`shrink-0 text-muted transition-transform ${isOpen ? "rotate-90" : ""}`}
                >
                  <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-mono text-[10px] text-muted">{track.number}</span>
                <span
                  className={`flex-1 truncate text-[12.5px] font-semibold ${
                    track.status === "planned" ? "text-muted" : "text-ink"
                  }`}
                >
                  {track.title}
                </span>
                {track.status === "live" ? (
                  <span className="font-mono text-[10px] text-muted">
                    {doneHere}/{track.readyCount}
                  </span>
                ) : (
                  <span className="rounded bg-line/50 px-1 py-px font-mono text-[8.5px] uppercase tracking-wide text-muted">
                    soon
                  </span>
                )}
              </button>

              {isOpen ? (
                <ul className="mb-1 ml-[18px] space-y-0.5 border-l border-line pl-2">
                  {track.lessons.map((lesson) => {
                    const href = `/${track.slug}/${lesson.slug}`;
                    const active = pathname === href;
                    const complete =
                      lesson.ready &&
                      lesson.content &&
                      isLessonComplete(progress, track.slug, lesson.slug, lesson.content.steps.length);

                    if (!lesson.ready) {
                      return (
                        <li key={lesson.slug}>
                          <div className="flex items-center gap-2 rounded-md px-2 py-[5px] text-muted/60" title="Not written yet">
                            <span className="w-4 font-mono text-[9.5px]">{String(lesson.order).padStart(2, "0")}</span>
                            <span className="flex-1 truncate text-[11.5px] leading-tight">{lesson.title}</span>
                            <span className="h-1 w-1 shrink-0 rounded-full bg-line" />
                          </div>
                        </li>
                      );
                    }

                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={href}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-2 rounded-md border px-2 py-[6px] transition ${
                            active
                              ? "border-line bg-paper text-ink"
                              : "border-transparent text-muted hover:bg-paper/70 hover:text-ink"
                          }`}
                        >
                          <span className={`w-4 shrink-0 font-mono text-[9.5px] ${active ? "text-accent" : "text-muted/80"}`}>
                            {String(lesson.order).padStart(2, "0")}
                          </span>
                          <span className="flex-1 truncate text-[11.5px] leading-tight">{lesson.title}</span>
                          {complete ? <Check /> : <span className="h-1 w-1 shrink-0 rounded-full bg-line" />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-line px-5 py-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-muted">
          <span className="uppercase tracking-[0.14em]">Progress</span>
          <span>{done} {done === 1 ? "lesson" : "lessons"}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${Math.min(100, (done / Math.max(1, tracks.reduce((n, t) => n + t.readyCount, 0))) * 100)}%` }}
          />
        </div>
        <p className="mt-2 text-[10.5px] leading-snug text-muted/80">
          Free, no account. Saved in this browser.
        </p>
      </div>
    </aside>
  );
}
