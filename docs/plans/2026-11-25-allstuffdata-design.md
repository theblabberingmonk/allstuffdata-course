# AllStuffData — Design

**Date:** 2026-11-25
**Status:** v1 approved, vertical slice in progress
**Repo:** `Projects/AllStuffData`

## Update — 2026-11-26

Scope expanded from one track to the full curriculum.

- **18 tracks / 36 modules / 144 lessons** are now listed publicly in
  `src/content/curriculum.ts`, and **all 144 are written** (600 steps), covering text,
  image, video and audio, plus inference, agents, safety, MLOps, open models, hardware and
  capstone projects.
- Thirty-one visual primitives; six are interactive (loss, gradient descent, tokenizer,
  attention, diffusion, LoRA rank). Ten are full infographics: agent loop, RAG flow,
  KV cache, latency budget, eval gate, quantisation scale, transformer block, training
  stages, threat map, ML pipeline.
- `/labs` is a native interactive lab, not an embed: a GPU pipeline built from the same
  SVG primitives and tokens as the lessons, shared with hardware lesson 1. The stepped
  interaction is inspired by the MIT Inkworks skill; no kit or iframe is vendored.
- Routes are `/[track]/[lesson]`; `/` is a landing page and `/curriculum` is the syllabus.
- Progress keys are namespaced `track/lesson` (storage key `asd.progress.v2`).

## 1. What this is

A byte-sized, visual-first course for understanding AI. Same shape as
`byte-sized-algorithms.vercel.app`: tracks → lessons → short steps, one idea and one
animated visual per step.

Target audience: developers and technically curious people who can build software but
have never trained a model, fine-tuned one, or shipped an agent. Not researchers.

**One-line promise:** by the end of a track you can explain the mechanism on a
whiteboard, not recite the marketing.

## 2. Goals

- Explain mechanisms through **manipulable visuals**, not prose.
- Ship content as **data**, so a new lesson is a config object, not a bespoke page.
- **Fully static** first render: fast, cheap, no DB for content.
- Work **without an account**; add Clerk + Supabase later without a rewrite.

Non-goals for v1: challenges, cheatsheets, search, accounts, quizzes, video,
multi-language, dark-mode-perfect SVG art, mobile drawer navigation.

## 3. Curriculum

Nine planned tracks. Only track 01 ships in v1.

| # | Track | Lessons | Decay |
|---|---|---|---|
| 01 | Foundations | 8 | Evergreen |
| 02 | Neural nets from scratch | 10 | Evergreen |
| 03 | Tokenization & inference | 7 | Slow |
| 04 | Training LLMs | 9 | Slow |
| 05 | Prompting & RAG | 7 | Medium |
| 06 | Agentic dev | 8 | Fast |
| 07 | Coding agents / Claude Code | 8 | Fast |
| 08 | Image generation | 7 | Medium |
| 09 | LoRA & fine-tuning | 6 | Slow |

Tracks 03–09 are listed in the sidebar as `soon` with no content. Listing them sets
expectations and makes the roadmap visible.

### Track 01 — Foundations

1. **What "AI" actually means** — rules vs learned weights vs generative models
2. **Data is the program** — rows, features, labels, vectors
3. **A model is a guess machine** — parameters as knobs
4. **Loss: scoring the guess** — one number for "how wrong" *(flagship)*
5. **Gradient descent** — slope → step → repeat *(flagship)*
6. **The training loop** — forward, loss, backward, update
7. **Overfitting** — train error vs validation error
8. **From toy model to neural net** — the same loop, stacked

## 4. Content model

Content is TypeScript data in `src/content`, imported at build time. No CMS, no DB.

```ts
type VisualKind =
  | "pipeline" | "table-vector" | "scatter-fit" | "loss-curve"
  | "gradient-ball" | "training-loop" | "dual-curve" | "network-graph";

type LessonStep = {
  id: string;
  title: string;        // rail label
  kicker?: string;      // "Concept" | "Try it"
  body: string[];
  notice?: { tone: "note" | "warn" | "tip"; text: string };
  visual: { kind: VisualKind; props?: Record<string, unknown> };
  pseudocode?: string;
};

type Lesson = {
  slug: string;         // "1" … "8" for foundations
  order: number;
  title: string;
  summary: string;
  minutes: number;
  steps: LessonStep[];
};
```

**Why:** a lesson step is pure data, so it can later be authored in a CMS, generated,
or tested. The renderer switch is the only coupling point.

## 5. Visual primitive kit

Eight SVG primitives, all parameterized by step props. They share a `Canvas` wrapper
(card, grid, vignette, caption) so they feel like one system.

| Kind | Used in | Interactive |
|---|---|---|
| `pipeline` | 1 | no |
| `table-vector` | 2 | no |
| `scatter-fit` | 3 | no |
| `loss-curve` | 4 | yes — scrub `w` |
| `gradient-ball` | 5 | yes — step + learning-rate |
| `training-loop` | 6 | no |
| `dual-curve` | 7 | no |
| `network-graph` | 8 | no |

Rule: **no per-lesson bespoke animation.** If a lesson needs a new look, add a prop.

## 6. Routing & state

- `/` redirects to `/foundations/1`.
- `/foundations/[lesson]` — one lesson, step held in local state.
- Step is mirrored to `?step=n` with `history.replaceState` (shareable, no re-render).
- Deliberate difference from the reference: **real paths, not `#/` hashes.** Better for
  SEO and for Vercel analytics. Visual language is shared; the URL scheme is not.
- `←`/`→` move steps, ignored when focus is in an input.

## 7. Progress without auth

`src/lib/progress.ts`, localStorage key `asd.progress.v1`:

```ts
{ maxStep: Record<string, number> }  // lessonSlug → highest step reached
```

A fresh browser starts at `0/8`. Sidebar counts a lesson complete when
`maxStep >= steps.length - 1`. A `window` event keeps the sidebar and lesson in sync.

**Migration path:** `readProgress()` and `writeProgress()` are the only storage touch
points. When Clerk arrives, `sync()` posts the blob to Supabase `/progress` and merges
on sign-in (max of local and remote). Nothing else changes.

## 8. Stack and free tiers

| Concern | Choice | Cost |
|---|---|---|
| Hosting | Vercel Hobby | $0 |
| Framework | Next.js App Router, static content | $0 |
| Styling | Tailwind v4 + CSS variables for theming | $0 |
| Content | TS files in repo | $0 |
| Progress | localStorage → Supabase `progress` table | $0 (500 MB) |
| Auth (later) | Clerk | $0 (10k MAU) |

Supabase schema (later, not now):

```sql
create table progress (
  user_id text primary key,
  max_step jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
```

## 9. Design language

Deliberately **not** a pixel clone of the reference. Shared grammar, own identity:

- Warm paper (`#F6F3EC`) + near-black ink (`#14161C`).
- One accent: indigo (`#5B5BD6`), amber (`#F2B544`) for highlights, green/red only for
  metrics.
- Rounded 14px cards, hairline borders, no shadows except the canvas.
- Monospace only in the pseudocode panel.
- Dark theme by swapping CSS variables under `[data-theme="dark"]`.

## 10. Testing

- `npm run build` is the gate: type-check + static generation for all 8 lessons.
- Manual: keyboard nav, step deep link, progress survives reload, mobile stack.
- Later: a content lint that asserts every step has ≥1 body paragraph and a known
  `visual.kind`.

## 11. Rollout

1. Vertical slice: lessons 4–5 with working interactive visuals. ✅
2. Fill lessons 1–3, 6–8 with the remaining primitives.
3. Deploy to Vercel, custom domain.
4. Track 02 (neural nets). Only then add Clerk + Supabase progress sync.
5. Revisit search/challenges once there are ≥40 lessons.
