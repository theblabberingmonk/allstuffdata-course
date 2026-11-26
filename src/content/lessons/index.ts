import type { LessonContent } from "../types";
import { foundationsContent } from "./foundations";
import { mathLessons } from "./math";

/**
 * Authored lessons, keyed by track slug and then by numeric lesson slug.
 * A track can be fully listed in the curriculum while only some lessons exist here.
 */
export const lessonContent: Record<string, Record<string, LessonContent>> = {
  foundations: foundationsContent,
  math: mathLessons,
};
