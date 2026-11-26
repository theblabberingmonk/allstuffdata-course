import { trackSpecs } from "./curriculum";
import { lessonContent } from "./lessons";
import type { LessonEntry, TrackEntry, TrackSpec } from "./types";

export type {
  LessonEntry,
  LessonStep,
  LessonContent,
  ModuleSpec,
  NoticeTone,
  TrackEntry,
  TrackSpec,
  TrackStatus,
  VisualKind,
} from "./types";

function build(spec: TrackSpec): TrackEntry {
  let order = 0;
  const lessons: LessonEntry[] = [];

  for (const mod of spec.modules) {
    for (const title of mod.lessons) {
      order += 1;
      const slug = String(order);
      const content = lessonContent[spec.slug]?.[slug];
      lessons.push({
        slug,
        order,
        title: content?.title ?? title,
        moduleId: mod.id,
        moduleTitle: mod.title,
        ready: Boolean(content),
        content,
      });
    }
  }

  return { ...spec, lessons, readyCount: lessons.filter((l) => l.ready).length };
}

/** Every track, with its lesson plan merged against authored content. */
export const tracks: TrackEntry[] = trackSpecs.map(build);

/** Flattened list of lessons that actually have content, in reading order. */
export const readyLessons: { track: TrackEntry; lesson: LessonEntry }[] = tracks.flatMap((track) =>
  track.lessons.filter((l) => l.ready).map((lesson) => ({ track, lesson })),
);

export const stats = {
  tracks: tracks.length,
  modules: tracks.reduce((n, t) => n + t.modules.length, 0),
  lessons: tracks.reduce((n, t) => n + t.lessons.length, 0),
  ready: readyLessons.length,
};

export function getTrack(slug: string): TrackEntry | undefined {
  return tracks.find((t) => t.slug === slug);
}

export function getLesson(
  trackSlug: string,
  lessonSlug: string,
): { track: TrackEntry; lesson: LessonEntry } | undefined {
  const track = getTrack(trackSlug);
  if (!track) return undefined;
  const lesson = track.lessons.find((l) => l.slug === lessonSlug && l.ready);
  if (!lesson) return undefined;
  return { track, lesson };
}

export function firstReadyLesson(trackSlug: string): LessonEntry | undefined {
  return getTrack(trackSlug)?.lessons.find((l) => l.ready);
}

/** Next authored lesson everywhere, so the last lesson of a track flows into the next track. */
export function nextLesson(
  trackSlug: string,
  lessonSlug: string,
): { track: TrackEntry; lesson: LessonEntry } | undefined {
  const i = readyLessons.findIndex((x) => x.track.slug === trackSlug && x.lesson.slug === lessonSlug);
  if (i < 0) return undefined;
  return readyLessons[i + 1];
}

export function lessonKey(trackSlug: string, lessonSlug: string): string {
  return `${trackSlug}/${lessonSlug}`;
}
