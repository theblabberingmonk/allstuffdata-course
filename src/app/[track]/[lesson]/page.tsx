import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { LessonView } from "@/components/LessonView";
import { getLesson, readyLessons } from "@/content";

export function generateStaticParams() {
  return readyLessons.map(({ track, lesson }) => ({
    track: track.slug,
    lesson: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string; lesson: string }>;
}): Promise<Metadata> {
  const { track, lesson } = await params;
  const found = getLesson(track, lesson);
  if (!found) return { title: "Lesson not found" };
  return {
    title: `${found.lesson.title} · ${found.track.title}`,
    description: found.lesson.content?.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ track: string; lesson: string }>;
}) {
  const { track, lesson } = await params;
  const found = getLesson(track, lesson);
  if (!found) notFound();

  return (
    <AppShell>
      <LessonView track={found.track} lesson={found.lesson} />
    </AppShell>
  );
}
