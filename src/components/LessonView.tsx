"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { nextLesson, type LessonEntry, type TrackEntry } from "@/content";
import type { LessonStep, NoticeTone } from "@/content/types";
import { isLessonComplete, markStep, useProgress } from "@/lib/progress";
import { Visual } from "./visuals";

const KICKER_LABEL: Record<string, string> = {
  Concept: "Concept",
  Failure: "Failure mode",
  Warning: "Warning",
  Takeaway: "Takeaway",
  Orientation: "Orientation",
  "Try it": "Interactive",
};

function NoticeBox({ tone, text }: { tone: NoticeTone; text: string }) {
  const styles = {
    note: { box: "border-accent/25 bg-accent-soft/60", label: "Note", ink: "text-accent" },
    warn: { box: "border-amber/40 bg-amber/10", label: "Watch out", ink: "text-amber" },
    tip: { box: "border-good/35 bg-good/10", label: "Tip", ink: "text-good" },
  }[tone];

  return (
    <div className={`mt-4 rounded-xl border px-3.5 py-3 ${styles.box}`}>
      <div className="flex items-center gap-1.5">
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={styles.ink}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16.5v.01" strokeLinecap="round" />
        </svg>
        <span className={`font-mono text-[9.5px] uppercase tracking-[0.14em] ${styles.ink}`}>{styles.label}</span>
      </div>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/80">{text}</p>
    </div>
  );
}

function StepRail({
  steps,
  index,
  onSelect,
}: {
  steps: LessonStep[];
  index: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-line bg-paper px-3 py-3 sm:px-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">In this lesson</span>
        <span className="hidden font-mono text-[9.5px] text-muted sm:block">
          ← → to step · {index + 1}/{steps.length}
        </span>
      </div>
      <div className="hide-scrollbar mt-3 flex gap-1 overflow-x-auto">
        {steps.map((s, i) => {
          const active = i === index;
          const done = i < index;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active ? "step" : undefined}
              className="group flex min-w-[74px] flex-1 flex-col items-center gap-1.5 rounded-lg px-1 py-1"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-medium transition ${
                  active
                    ? "border-accent bg-accent text-white"
                    : done
                      ? "border-good/50 bg-good/10 text-good"
                      : "border-line bg-cream/40 text-muted group-hover:border-muted/50"
                }`}
              >
                {done ? (
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                    <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`line-clamp-2 text-center text-[10.5px] leading-tight transition ${
                  active ? "font-medium text-ink" : "text-muted group-hover:text-ink/80"
                }`}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LessonView({ track, lesson }: { track: TrackEntry; lesson: LessonEntry }) {
  const [index, setIndex] = useState(0);
  const progress = useProgress();

  const steps = lesson.content?.steps ?? [];
  const last = steps.length - 1;
  const step = steps[Math.min(index, last)];
  const isLast = index === last;
  const complete = isLessonComplete(progress, track.slug, lesson.slug, steps.length);
  const next = nextLesson(track.slug, lesson.slug);

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("step");
    const n = raw ? Number(raw) : NaN;
    if (Number.isInteger(n) && n >= 1 && n <= last + 1) setIndex(n - 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    markStep(track.slug, lesson.slug, index);
    const url = new URL(window.location.href);
    if (index === 0) url.searchParams.delete("step");
    else url.searchParams.set("step", String(index + 1));
    window.history.replaceState(null, "", url);
  }, [index, lesson.slug, track.slug]);

  const go = useCallback(
    (i: number) => {
      setIndex(Math.max(0, Math.min(last, i)));
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [last],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  if (!step) return null;

  const kicker = step.kicker ? (KICKER_LABEL[step.kicker] ?? step.kicker) : null;

  return (
    <div className="px-4 py-5 lg:px-7 lg:py-6">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 xl:flex-row">
        <section className="min-w-0 flex-1">
          <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                <Link href="/curriculum" className="transition hover:text-ink">
                  {track.number} {track.title}
                </Link>
                <span className="text-line">/</span>
                <span>{lesson.moduleTitle}</span>
                <span className="text-line">/</span>
                <span>
                  Lesson {lesson.order} of {track.lessons.length}
                </span>
              </div>
              <h1 className="mt-1.5 text-[24px] font-semibold leading-tight tracking-tight sm:text-[28px]">
                {lesson.title}
              </h1>
            </div>
            <div className="flex items-center gap-1.5 pb-1 font-mono text-[10px] text-muted">
              <span className="rounded-full border border-line px-2 py-[3px]">{lesson.content?.minutes} min</span>
              <span className="rounded-full border border-line px-2 py-[3px]">{steps.length} steps</span>
            </div>
          </header>

          <div className="h-[380px] sm:h-[440px] xl:h-[500px]">
            <Visual key={step.id} kind={step.visual.kind} props={step.visual.props} />
          </div>

          <StepRail steps={steps} index={index} onSelect={go} />
        </section>

        <aside className="w-full shrink-0 space-y-4 xl:w-[352px]">
          <div key={step.id} className="step-in rounded-2xl border border-line bg-paper p-5">
            <div className="flex items-center justify-between">
              {kicker ? (
                <span className="rounded-md bg-accent-soft px-2 py-[3px] font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                  {kicker}
                </span>
              ) : (
                <span />
              )}
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                Step {index + 1}/{steps.length}
              </span>
            </div>

            <h2 className="mt-3 text-[19px] font-semibold leading-snug tracking-tight">{step.title}</h2>

            <div className="mt-3 space-y-2.5">
              {step.body.map((para, i) => (
                <p key={i} className="text-[13.5px] leading-relaxed text-ink/85">
                  {para}
                </p>
              ))}
            </div>

            {step.notice ? <NoticeBox tone={step.notice.tone} text={step.notice.text} /> : null}

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                disabled={index === 0}
                className="rounded-lg border border-line px-3 py-2 text-[12px] font-medium text-muted transition enabled:hover:border-muted/50 enabled:hover:text-ink disabled:opacity-35"
              >
                Back
              </button>
              {isLast ? (
                next ? (
                  <Link
                    href={`/${next.track.slug}/${next.lesson.slug}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-3 py-2 text-[12px] font-semibold text-cream transition hover:opacity-85"
                  >
                    Next lesson
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                ) : (
                  <span className="flex flex-1 items-center justify-center rounded-lg bg-good/15 px-3 py-2 text-[12px] font-semibold text-good">
                    Course finished
                  </span>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-3 py-2 text-[12px] font-semibold text-cream transition hover:opacity-85"
                >
                  Next
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {step.pseudocode ? (
            <div className="overflow-hidden rounded-2xl border border-line bg-ink">
              <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2.5">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-cream/55">pseudocode</span>
                <span className="font-mono text-[9.5px] text-cream/35">illustrative</span>
              </div>
              <pre className="overflow-x-auto px-4 py-3 font-mono text-[11.5px] leading-relaxed text-cream/90">
                {step.pseudocode}
              </pre>
            </div>
          ) : null}

          {isLast ? (
            <div className="rounded-2xl border border-good/35 bg-good/10 p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-good/20">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-good)" strokeWidth="3.4">
                    <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-[13px] font-semibold">Lesson complete</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                {complete
                  ? "Saved in this browser. The sidebar count is updated."
                  : "Reaching the last step is what marks a lesson done."}
              </p>
              {next ? (
                <Link
                  href={`/${next.track.slug}/${next.lesson.slug}`}
                  className="mt-3 block truncate text-[12px] font-medium text-accent hover:underline"
                >
                  Up next · {next.track.number} {next.track.title}, lesson {next.lesson.order} →
                </Link>
              ) : (
                <p className="mt-3 text-[12px] text-muted">That is every written lesson so far.</p>
              )}
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
