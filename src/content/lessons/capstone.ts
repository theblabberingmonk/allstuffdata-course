import type { LessonContent } from "../types";

/** Track 16 — Capstone projects. Four steps per lesson. */
export const capstoneLessons: Record<string, LessonContent> = {
  "1": {
    title: "Ship a RAG assistant",
    summary: "A complete retrieval system you can defend in an interview or a demo.",
    minutes: 6,
    steps: [
      {
        id: "corpus",
        title: "Pick a corpus you can cite",
        kicker: "Build",
        body: [
          "Choose 50–500 documents with clear structure: product docs, a public handbook, a set of papers. Avoid anything whose licence you cannot explain.",
          "Every answer must cite a chunk. If you cannot point to the source, the demo is a chatbot with extra steps.",
        ],
        visual: { kind: "flow", props: { highlight: 0 } },
      },
      {
        id: "index",
        title: "Chunk, embed, index",
        kicker: "Build",
        body: [
          "Chunk on headings, 400–800 tokens with overlap. Store title, section path and URL. Embed with one model and keep it fixed.",
          "Use hybrid search if you have identifiers or error codes; pure vector will miss them.",
        ],
        visual: { kind: "token-grid", props: { highlight: 2 } },
      },
      {
        id: "answer",
        title: "Answer with citations",
        kicker: "Build",
        body: [
          "Retrieve, rerank, then prompt with numbered passages and require the model to cite ids. Reject answers with no supporting passage.",
          "Return “I don't know” when the top score is below a threshold — and measure how often that happens.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "eval",
        title: "Evaluate it honestly",
        kicker: "Ship",
        body: [
          "50 questions from real usage, expected source and expected answer. Report retrieval recall@5 and answer groundedness separately.",
          "Log every query, chunk set and answer. That trace is the project.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
      },
    ],
  },

  "2": {
    title: "Fine-tune a small model",
    summary: "QLoRA on a 7–8B model, with a before/after you can prove.",
    minutes: 6,
    steps: [
      {
        id: "task",
        title: "Pick a narrow task",
        kicker: "Build",
        body: [
          "Classification, extraction into a fixed schema, or a specific tone. Narrow tasks are measurable and actually improve with small data.",
          "Do not start with “make it smarter”. You will not be able to tell if it worked.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "data",
        title: "Build 500 good examples",
        kicker: "Build",
        body: [
          "Hand-label or carefully verify. Hold out 100 by conversation, not by message. Keep the prompt format identical to production.",
          "One wrong label is a lesson the model will generalise.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "train",
        title: "Train the adapter",
        kicker: "Build",
        body: [
          "4-bit base, rank 16, α 32, lr 2e-4, 1–3 epochs, effective batch 16. Checkpoint every 50 steps and evaluate each one.",
          "If validation loss rises while training loss falls, stop. That is the whole tuning story.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16, interactive: true } },
      },
      {
        id: "prove",
        title: "Prove the delta",
        kicker: "Ship",
        body: [
          "Run base and adapter on the same 100 held-out examples with the same prompt. Report task score, schema validity and a general-capability regression check.",
          "Ship the adapter plus the eval, not just the weights.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: true } },
      },
    ],
  },

  "3": {
    title: "Build an agent harness",
    summary: "A loop, four tools, real limits, and a trace you can read.",
    minutes: 6,
    steps: [
      {
        id: "tools",
        title: "Four tools are enough",
        kicker: "Build",
        body: [
          "search, read_file, write_file, run_tests. Each with a tight schema and errors written for the model to read.",
          "No shell. Add one only when you can explain the sandbox around it.",
        ],
        visual: { kind: "flow", props: { layers: [3, 5, 2], highlightLayer: 1 } },
      },
      {
        id: "loop",
        title: "The loop",
        kicker: "Build",
        body: [
          "Append tool results to the transcript, cap steps and total tokens, detect repeated identical actions, and force a final answer on exhaustion.",
          "Every loop iteration is logged with the action, arguments and result.",
        ],
        visual: { kind: "flow", props: { stage: 1 } },
      },
      {
        id: "context",
        title: "Keep context sane",
        kicker: "Build",
        body: [
          "Truncate tool output, summarize old turns, and never paste a whole file when a range will do.",
          "Measure the context size at every step; if it grows faster than the work, fix the tools.",
        ],
        visual: { kind: "token-grid", props: { highlight: 4 } },
      },
      {
        id: "eval",
        title: "Tasks with checkable success",
        kicker: "Ship",
        body: [
          "Ten repo tasks with tests. Score pass rate, steps, tokens and whether it touched files it should not.",
          "Run each task five times. A single run tells you nothing about an agent.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "4": {
    title: "Train a tiny GPT",
    summary: "A character-level model on one file, end to end.",
    minutes: 6,
    steps: [
      {
        id: "data",
        title: "One text, one vocabulary",
        kicker: "Build",
        body: [
          "Pick a single text file. Build a character vocabulary, encode the whole file, and split 90/10.",
          "Character-level is inefficient and perfect for learning: no tokenizer bugs, no data pipeline.",
        ],
        visual: { kind: "token-grid", props: { tokens: ["a", "l", "l", "s", "t", "u", "f"], highlight: 1 } },
      },
      {
        id: "model",
        title: "A small transformer",
        kicker: "Build",
        body: [
          "4 layers, 4 heads, 128 dimensions, context 128. Causal self-attention, MLP, residuals, LayerNorm, final projection to vocabulary.",
          "If loss does not fall below ~2.0 on a small corpus, check the mask and the loss shift.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "train",
        title: "Train and sample",
        kicker: "Build",
        body: [
          "AdamW, lr 3e-4, warmup, batch 32. Sample every few hundred steps and read the output: it should move from noise to words to sentences.",
          "Overfit a tiny corpus on purpose first. That proves the loop works.",
        ],
        visual: { kind: "loss-curve", props: { w: 5.6, showTangent: true } },
      },
      {
        id: "understand",
        title: "Change one thing",
        kicker: "Ship",
        body: [
          "Remove the causal mask, then the residuals, then the positional information. Watch what breaks and why.",
          "That experiment is worth more than a week of reading about transformers.",
        ],
        visual: { kind: "attention-matrix", props: { row: 4, mask: true } },
      },
    ],
  },

  "5": {
    title: "Generate images with ControlNet",
    summary: "Condition on structure so the output is repeatable.",
    minutes: 6,
    steps: [
      {
        id: "baseline",
        title: "Baseline first",
        kicker: "Build",
        body: [
          "Generate the same prompt with five seeds. Notice how much composition varies. That variance is what control removes.",
          "Write down seed, sampler, steps and guidance for every image. Untracked generations are not experiments.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.4, interactive: true } },
      },
      {
        id: "control",
        title: "Add a condition",
        kicker: "Build",
        body: [
          "Use a depth map or a pose skeleton from a reference. Set control strength high enough to hold the layout and low enough to allow style.",
          "Text still matters: control fixes geometry, the prompt fixes content and look.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "evaluate",
        title: "Compare properly",
        kicker: "Build",
        body: [
          "Same prompt, same seed, control on/off. Judge composition adherence separately from image quality.",
          "A control that makes every image look the same has over-constrained the model.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: true } },
      },
      {
        id: "ship",
        title: "Make it repeatable",
        kicker: "Ship",
        body: [
          "Store the workflow: model hash, control image, strength, sampler, seed. A generation you cannot reproduce is a one-off.",
          "Add a LoRA only after control works. Style on top of unstable composition is chaos.",
        ],
        visual: { kind: "lora-rank", props: { rank: 8 } },
      },
    ],
  },

  "6": {
    title: "Evaluate everything",
    summary: "The final project: a scoreboard for every track you have taken.",
    minutes: 6,
    steps: [
      {
        id: "collect",
        title: "Collect the cases",
        kicker: "Build",
        body: [
          "Take 20 real prompts from each project: RAG, fine-tune, agent, image, speech. Include the failures you already know about.",
          "Gold answers, expected sources, and a pass rule for each case.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "harness",
        title: "One harness",
        kicker: "Build",
        body: [
          "A single script that runs every case, records output, latency, cost and pass/fail, and writes a report.",
          "Version the eval set and the harness. Runs must be comparable across weeks.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "judge",
        title: "Judge carefully",
        kicker: "Build",
        body: [
          "Exact match where possible. A rubric-based model judge otherwise, calibrated against 30 human labels.",
          "Report agreement between judge and human. A judge nobody validated is a random number generator.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "loop",
        title: "Then change one thing",
        kicker: "Ship",
        body: [
          "Swap a model, edit a prompt, add a reranker. Re-run. If the scoreboard does not move, the change was noise.",
          "This loop — build, measure, change one thing — is the job.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 24, showBest: true } },
      },
    ],
  },
};
