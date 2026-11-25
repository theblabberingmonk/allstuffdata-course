"use client";

import { useEffect, useState } from "react";
import { foundations } from "@/content/foundations";

const KEY = "asd.progress.v1";
const EVENT = "asd:progress";

export type Progress = { maxStep: Record<string, number> };

export function emptyProgress(): Progress {
  return { maxStep: {} };
}

export function readProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { maxStep: parsed.maxStep ?? {} };
  } catch {
    return emptyProgress();
  }
}

export function writeProgress(next: Progress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* storage unavailable (private mode) — progress is just ephemeral */
  }
}

/** Record the furthest step reached in a lesson. Never moves backwards. */
export function markStep(lessonSlug: string, stepIndex: number) {
  const current = readProgress();
  const prev = current.maxStep[lessonSlug] ?? -1;
  if (stepIndex <= prev) return;
  writeProgress({ maxStep: { ...current.maxStep, [lessonSlug]: stepIndex } });
}

export function isLessonComplete(progress: Progress, slug: string): boolean {
  const lesson = foundations.find((l) => l.slug === slug);
  if (!lesson) return false;
  return (progress.maxStep[slug] ?? -1) >= lesson.steps.length - 1;
}

export function completedCount(progress: Progress): number {
  return foundations.filter((l) => isLessonComplete(progress, l.slug)).length;
}

export function useProgress(): Progress {
  const [progress, setProgress] = useState<Progress>(emptyProgress);

  useEffect(() => {
    setProgress(readProgress());
    const onChange = () => setProgress(readProgress());
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  return progress;
}
