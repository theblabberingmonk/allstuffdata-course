export type VisualKind =
  | "pipeline"
  | "table-vector"
  | "scatter-fit"
  | "loss-curve"
  | "gradient-ball"
  | "training-loop"
  | "dual-curve"
  | "network-graph"
  | "function-plot"
  | "chain"
  | "vector-space"
  | "matrix-grid"
  | "distribution-bars"
  | "token-grid"
  | "attention-matrix"
  | "scaling-plot"
  | "pixel-grid"
  | "diffusion-strip"
  | "lora-rank"
  | "waveform"
  | "flow"
  | "agent-loop"
  | "rag-flow"
  | "kv-cache"
  | "latency-budget"
  | "gate-diagram"
  | "quant-scale"
  | "transformer-block"
  | "training-stages"
  | "threat-map"
  | "ml-pipeline"
  | "gpu-pipeline";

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

/** The authored part of a lesson, without its position in a track. */
export type LessonContent = Pick<Lesson, "title" | "summary" | "minutes" | "steps">;

export interface ModuleSpec {
  id: string;
  title: string;
  lessons: string[];
}

export type TrackStatus = "live" | "building" | "planned";

export interface TrackSpec {
  slug: string;
  number: string;
  title: string;
  /** One line, shown under the title on cards. */
  short: string;
  blurb: string;
  status: TrackStatus;
  modules: ModuleSpec[];
}

/** A lesson after merging the curriculum plan with authored content. */
export interface LessonEntry {
  slug: string;
  order: number;
  title: string;
  moduleId: string;
  moduleTitle: string;
  ready: boolean;
  content?: LessonContent;
}

export interface TrackEntry extends TrackSpec {
  lessons: LessonEntry[];
  readyCount: number;
}
