"use client";

import { useEffect, useState } from "react";
import { lessonKey, tracks } from "@/content";

const KEY = "asd.progress.v2";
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
export function markStep(trackSlug: string, lessonSlug: string, stepIndex: number) {
  const key = lessonKey(trackSlug, lessonSlug);
  const current = readProgress();
  const prev = current.maxStep[key] ?? -1;
  if (stepIndex <= prev) return;
  writeProgress({ maxStep: { ...current.maxStep, [key]: stepIndex } });
}

export function isLessonComplete(
  progress: Progress,
  trackSlug: string,
  lessonSlug: string,
  stepCount: number,
): boolean {
  return (progress.maxStep[lessonKey(trackSlug, lessonSlug)] ?? -1) >= stepCount - 1;
}

export function trackCompletedCount(progress: Progress, trackSlug: string): number {
  const track = tracks.find((t) => t.slug === trackSlug);
  if (!track) return 0;
  return track.lessons.filter(
    (l) => l.ready && l.content && isLessonComplete(progress, trackSlug, l.slug, l.content.steps.length),
  ).length;
}

export function totalCompletedCount(progress: Progress): number {
  return tracks.reduce((n, t) => n + trackCompletedCount(progress, t.slug), 0);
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
