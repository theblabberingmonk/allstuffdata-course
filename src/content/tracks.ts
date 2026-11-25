import type { TrackMeta } from "./types";

export const tracks: TrackMeta[] = [
  {
    slug: "foundations",
    number: "01",
    title: "Foundations",
    blurb: "What learning actually is: data, guesses, loss, and the loop that fixes them.",
    status: "available",
    lessonCount: 8,
  },
  {
    slug: "neural-nets",
    number: "02",
    title: "Neural nets from scratch",
    blurb: "From one neuron to a transformer block, built up one mechanism at a time.",
    status: "planned",
    lessonCount: 10,
  },
  {
    slug: "inference",
    number: "03",
    title: "Tokens & inference",
    blurb: "Tokens, context windows, sampling, temperature, and why output costs what it costs.",
    status: "planned",
    lessonCount: 7,
  },
  {
    slug: "training-llms",
    number: "04",
    title: "Training LLMs",
    blurb: "Pretraining, SFT, preference tuning, scaling laws, evals, distillation.",
    status: "planned",
    lessonCount: 9,
  },
  {
    slug: "rag",
    number: "05",
    title: "Prompting & RAG",
    blurb: "Structured output, retrieval, chunking, and measuring whether any of it works.",
    status: "planned",
    lessonCount: 7,
  },
  {
    slug: "agents",
    number: "06",
    title: "Agentic dev",
    blurb: "The loop, tools, memory, planning, MCP, multi-agent systems, and failure modes.",
    status: "planned",
    lessonCount: 8,
  },
  {
    slug: "coding-agents",
    number: "07",
    title: "Coding agents",
    blurb: "Claude Code in practice: context files, subagents, hooks, skills, review loops.",
    status: "planned",
    lessonCount: 8,
  },
  {
    slug: "image-gen",
    number: "08",
    title: "Image generation",
    blurb: "Diffusion intuition, latent space, guidance, inpainting, and ControlNet.",
    status: "planned",
    lessonCount: 7,
  },
  {
    slug: "lora",
    number: "09",
    title: "LoRA & fine-tuning",
    blurb: "What fine-tuning changes, what LoRA really is, and when not to fine-tune at all.",
    status: "planned",
    lessonCount: 6,
  },
];

export const foundationTrack = tracks[0];
