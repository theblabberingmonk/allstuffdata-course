export type VisualKind =
  | "pipeline"
  | "table-vector"
  | "scatter-fit"
  | "loss-curve"
  | "gradient-ball"
  | "training-loop"
  | "dual-curve"
  | "network-graph";

export type NoticeTone = "note" | "warn" | "tip";

export interface LessonStep {
  /** Stable id, used for deep links and analytics. */
  id: string;
  /** Label shown in the step rail. Keep under ~34 characters. */
  title: string;
  /** Small badge above the step title. */
  kicker?: string;
  body: string[];
  notice?: { tone: NoticeTone; text: string };
  visual: { kind: VisualKind; props?: Record<string, unknown> };
  pseudocode?: string;
}

export interface Lesson {
  /** Numeric slug within the track: "1" … "8". */
  slug: string;
  order: number;
  title: string;
  summary: string;
  minutes: number;
  steps: LessonStep[];
}

export interface TrackMeta {
  slug: string;
  number: string;
  title: string;
  blurb: string;
  status: "available" | "planned";
  lessonCount: number;
}
