# AllStuffData

Free, visual-first lessons on how AI actually works. **14 tracks, 30 modules, 119 lessons
mapped** — no account, no paywall, no locked chapters.

The shape is a course player: **tracks → modules → lessons → short steps**, with one idea
and one animated visual per step.

## Status

| # | Track | Lessons | State |
|---|---|---|---|
| 01 | Foundations | 8 | ✅ written |
| 02 | Math for AI | 8 | ✅ written |
| 03 | Neural nets from scratch | 10 | planned |
| 04 | Transformers & LLMs | 10 | planned |
| 05 | Training LLMs | 10 | planned |
| 06 | Inference & serving | 9 | planned |
| 07 | Prompting & RAG | 8 | planned |
| 08 | Agents & harness | 10 | planned |
| 09 | Coding agents (Claude Code) | 9 | planned |
| 10 | Image generation | 8 | planned |
| 11 | Fine-tuning & LoRA | 8 | planned |
| 12 | MLOps for AI | 8 | planned |
| 13 | Safety & red-teaming | 7 | planned |
| 14 | Capstone projects | 6 | planned |

`16 / 119` lessons are written. Planned lessons are listed by title in the public
curriculum — the roadmap is visible, not hidden behind a signup.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + static generation (the gate)
npm start
```

## Routes

- `/` — landing page (tracks, status, the “why free” note)
- `/curriculum` — every track, module and lesson, with what is written
- `/foundations/1` … `/foundations/8`
- `/math/1` … `/math/8`
- `?step=3` — deep link to a step (1-based)
- `←` / `→` — move between steps

## Structure

```
src/
  app/
    page.tsx                        # landing
    curriculum/page.tsx             # full syllabus
    [track]/[lesson]/page.tsx       # static lesson route
    layout.tsx, globals.css
  components/
    AppShell, TopBar, Sidebar       # chrome
    LessonView                      # step state, keyboard nav, deep links
    visuals/                        # 13 reusable SVG primitives + switch
  content/
    curriculum.ts                   # the full syllabus (titles only)
    lessons/
      foundations.ts, math.ts       # authored steps
      index.ts                      # track → lesson-slug → content
    index.ts                        # merges plan + content, stats, navigation
    types.ts
  lib/
    progress.ts                     # localStorage progress (key: asd.progress.v2)
```

## Adding a lesson

1. Add the title to the right module in `content/curriculum.ts` (this adds it to the
   sidebar and curriculum page, marked `soon`).
2. Add the steps under that numeric slug in `content/lessons/<track>.ts`.
3. Use an existing visual kind, or add one primitive to `components/visuals` and a case to
   the `Visual` switch.

A lesson step is data:

```ts
{
  id: "slope",
  title: "The slope is a direction",
  kicker: "Concept",
  body: ["…", "…"],
  visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, steps: 3 } },
  notice: { tone: "warn", text: "…" },
  pseudocode: "grad = dLoss/dw",
}
```

## Visual kit

`pipeline`, `table-vector`, `scatter-fit`, `loss-curve`, `gradient-ball`,
`training-loop`, `dual-curve`, `network-graph`, `function-plot`, `chain`,
`vector-space`, `matrix-grid`, `distribution-bars`.

All share one `Canvas` (card, grid, vignette, caption) and the same colour tokens, so new
lessons feel native instead of bolted on. Two are interactive: the loss curve and
gradient descent.

## Progress

localStorage only, key `asd.progress.v2`, shape
`{ maxStep: { "track/lesson": n } }`. A lesson counts as complete once its last step is
reached. `readProgress` / `writeProgress` are the only storage touch points.

When accounts arrive: Clerk for auth, Supabase table
`progress(user_id text primary key, max_step jsonb, updated_at timestamptz)`, merge with
`max(local, remote)` on sign-in. Nothing else changes.

## Deploy

1. Push to GitHub.
2. Import in Vercel — framework auto-detected, no env vars.
3. All written lessons are statically generated; no server or database on the free tier.

## Design notes

Warm paper + ink + a single indigo accent, amber for errors/what-if, green for success.
Dark theme swaps CSS variables under `[data-theme="dark"]`. Content structure is inspired
by sequenced technical courses; the visual language and copy are original.

Rationale and roadmap: `docs/plans/2026-11-25-allstuffdata-design.md`.
