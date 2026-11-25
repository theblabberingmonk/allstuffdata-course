import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { LessonView } from "@/components/LessonView";
import { foundations, getLesson } from "@/content/foundations";

export function generateStaticParams() {
  return foundations.map((lesson) => ({ lesson: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson } = await params;
  const data = getLesson(lesson);
  if (!data) return { title: "Lesson not found" };
  return {
    title: `Lesson ${data.order}: ${data.title}`,
    description: data.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson } = await params;
  const data = getLesson(lesson);
  if (!data) notFound();

  return (
    <AppShell>
      <LessonView lesson={data} />
    </AppShell>
  );
}
