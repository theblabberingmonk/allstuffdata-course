"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { foundations } from "@/content/foundations";
import { tracks } from "@/content/tracks";
import { completedCount, isLessonComplete, useProgress } from "@/lib/progress";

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
  const done = completedCount(progress);

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[276px] shrink-0 flex-col border-r border-line bg-cream/50 lg:flex">
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Course</span>
        <span className="font-mono text-[10px] text-muted">8 lessons</span>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        {tracks.map((track) => {
          const available = track.status === "available";
          return (
            <div key={track.slug} className="mb-3">
              <div
                className={`flex items-center gap-2 rounded-lg px-2 py-2 ${
                  available ? "" : "opacity-55"
                }`}
              >
                <span className="font-mono text-[10px] text-muted">{track.number}</span>
                <span className="flex-1 truncate text-[12.5px] font-semibold text-ink">
                  {track.title}
                </span>
                {available ? (
                  <span className="font-mono text-[10px] text-muted">
                    {done}/{track.lessonCount}
                  </span>
                ) : (
                  <span className="rounded bg-line/50 px-1 py-px font-mono text-[9px] uppercase tracking-wide text-muted">
                    soon
                  </span>
                )}
              </div>

              {available ? (
                <ul className="mt-1 space-y-0.5">
                  {foundations.map((lesson) => {
                    const href = `/foundations/${lesson.slug}`;
                    const active = pathname === href;
                    const complete = isLessonComplete(progress, lesson.slug);
                    return (
                      <li key={lesson.slug}>
                        <Link
                          href={href}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 transition ${
                            active
                              ? "border-line bg-paper text-ink shadow-[0_1px_2px_rgba(20,22,28,0.04)]"
                              : "border-transparent text-muted hover:bg-paper/70 hover:text-ink"
                          }`}
                        >
                          <span
                            className={`w-4 shrink-0 font-mono text-[10px] ${
                              active ? "text-accent" : "text-muted/80"
                            }`}
                          >
                            {String(lesson.order).padStart(2, "0")}
                          </span>
                          <span className="flex-1 truncate text-[12.5px] leading-tight">
                            {lesson.title}
                          </span>
                          {complete ? (
                            <Check />
                          ) : (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
                          )}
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
          <span>
            {done}/{foundations.length}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${(done / foundations.length) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[10.5px] leading-snug text-muted/80">
          Saved in this browser. Accounts arrive later.
        </p>
      </div>
    </aside>
  );
}
