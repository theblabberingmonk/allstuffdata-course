import type { TrackSpec } from "./types";

/**
 * The full syllabus. Every track is listed in public — nothing is hidden behind
 * an account or a paywall. `status` is honest about what is written.
 *
 * Lesson order inside a track is the order they appear, flattened across modules.
 * Slugs are numeric ("1", "2", …) so content lives in a registry keyed the same way.
 */
export const trackSpecs: TrackSpec[] = [
  {
    slug: "foundations",
    number: "01",
    title: "Foundations",
    short: "What learning actually is",
    blurb:
      "Data, guesses, loss, gradient descent, and the loop that fixes them. Nothing here expires.",
    status: "live",
    modules: [
      {
        id: "loop",
        title: "The learning loop",
        lessons: [
          "What “AI” actually means",
          "Data is the program",
          "A model is a guess machine",
          "Loss: scoring the guess",
          "Gradient descent",
        ],
      },
      {
        id: "depth",
        title: "Generalisation & depth",
        lessons: ["The training loop", "Overfitting", "From toy model to neural net"],
      },
    ],
  },
  {
    slug: "math",
    number: "02",
    title: "Math for AI",
    short: "Just the maths models actually use",
    blurb:
      "Calculus, vectors, matrices and probability — chosen for what appears inside a model, not for an exam.",
    status: "live",
    modules: [
      {
        id: "calculus",
        title: "Calculus",
        lessons: ["Functions are machines", "The derivative is a slope", "The chain rule"],
      },
      {
        id: "linear",
        title: "Linear algebra",
        lessons: ["Vectors are directions", "Dot product is similarity", "Matrices are transformations"],
      },
      {
        id: "probability",
        title: "Probability",
        lessons: ["Probability distributions", "Entropy and KL divergence"],
      },
    ],
  },
  {
    slug: "neural-nets",
    number: "03",
    title: "Neural nets from scratch",
    short: "One neuron to a working network",
    blurb:
      "Build the pieces by hand: a neuron, a layer, backprop, an optimiser, then a tiny network that trains.",
    status: "live",
    modules: [
      {
        id: "build",
        title: "Building blocks",
        lessons: [
          "One neuron",
          "Layers and activations",
          "Loss for classification",
          "Backprop by hand",
          "A tiny network in NumPy",
        ],
      },
      {
        id: "train",
        title: "Training at depth",
        lessons: [
          "Initialisation",
          "Optimisers: SGD to Adam",
          "Normalisation: LayerNorm and RMSNorm",
          "Regularisation and dropout",
          "A working MLP",
        ],
      },
    ],
  },
  {
    slug: "transformers",
    number: "04",
    title: "Transformers & LLMs",
    short: "Attention, blocks, and GPT",
    blurb:
      "Why attention replaced recurrence, what a transformer block contains, and how a GPT is assembled.",
    status: "live",
    modules: [
      {
        id: "attention",
        title: "Attention",
        lessons: [
          "Why sequences are hard",
          "Tokens and embeddings",
          "Queries, keys, values",
          "Multi-head attention",
        ],
      },
      {
        id: "block",
        title: "The block",
        lessons: [
          "Positional information (RoPE)",
          "The transformer block",
          "Residual stream and MLP",
          "Causal masking",
        ],
      },
      {
        id: "scale",
        title: "Scaling up",
        lessons: ["GPT from scratch", "Mixture of experts"],
      },
    ],
  },
  {
    slug: "training-llms",
    number: "05",
    title: "Training LLMs",
    short: "Pretraining to preference tuning",
    blurb:
      "Next-token prediction at scale, SFT, RLHF, DPO, reasoning training, evals and distillation.",
    status: "live",
    modules: [
      {
        id: "pretrain",
        title: "Pretraining",
        lessons: [
          "Next-token prediction",
          "The pretraining objective and data",
          "Scaling laws",
          "Data pipelines and deduplication",
        ],
      },
      {
        id: "post",
        title: "Post-training",
        lessons: [
          "Supervised fine-tuning",
          "RLHF and reward models",
          "DPO and preference pairs",
          "Reasoning models and RLVR",
        ],
      },
      {
        id: "quality",
        title: "Quality",
        lessons: ["Evaluating a model", "Distillation"],
      },
    ],
  },
  {
    slug: "inference",
    number: "06",
    title: "Inference & serving",
    short: "Make it fast and cheap",
    blurb:
      "Prefill, decode, KV cache, batching, quantisation, speculative decoding, and the cost arithmetic behind them.",
    status: "planned",
    modules: [
      {
        id: "math",
        title: "Serving math",
        lessons: [
          "Prefill vs decode",
          "KV cache",
          "Batching and throughput",
          "GPU memory arithmetic",
        ],
      },
      {
        id: "fast",
        title: "Making it fast",
        lessons: [
          "Sampling: temperature, top-p",
          "Quantisation",
          "Speculative decoding",
          "Latency and cost budgets",
          "Serving architectures",
        ],
      },
    ],
  },
  {
    slug: "prompting-rag",
    number: "07",
    title: "Prompting & RAG",
    short: "Structure, retrieval, evaluation",
    blurb:
      "Prompts as programs, structured output, tool calling, embeddings, chunking, reranking and honest evals.",
    status: "planned",
    modules: [
      {
        id: "prompt",
        title: "Prompting",
        lessons: [
          "Prompts are programs",
          "Structured output",
          "Few-shot and chain-of-thought",
          "Tool calling",
        ],
      },
      {
        id: "rag",
        title: "Retrieval",
        lessons: [
          "Embeddings and vector search",
          "Chunking and indexing",
          "Reranking",
          "Evaluating RAG",
        ],
      },
    ],
  },
  {
    slug: "agents",
    number: "08",
    title: "Agents & harness",
    short: "The loop, tools, and failure modes",
    blurb:
      "What actually makes an agent, how harnesses manage context and permissions, and why most agents fail.",
    status: "live",
    modules: [
      {
        id: "loop",
        title: "The loop",
        lessons: [
          "What makes an agent",
          "The agent loop",
          "Tools and schemas",
          "Context management",
          "Memory",
        ],
      },
      {
        id: "robust",
        title: "Making it robust",
        lessons: [
          "Planning and decomposition",
          "MCP",
          "Multi-agent systems",
          "Evals for agents",
          "Cost and failure modes",
        ],
      },
    ],
  },
  {
    slug: "coding-agents",
    number: "09",
    title: "Coding agents",
    short: "Claude Code in practice",
    blurb:
      "Repo context, CLAUDE.md, subagents, hooks, skills, permissions, review loops and parallel agents.",
    status: "planned",
    modules: [
      {
        id: "work",
        title: "Working with it",
        lessons: [
          "What a coding agent sees",
          "CLAUDE.md and repo context",
          "The edit-test loop",
          "Subagents",
        ],
      },
      {
        id: "scale",
        title: "Scaling it",
        lessons: [
          "Hooks",
          "Skills and commands",
          "Permissions and sandboxing",
          "Review loops and CI",
          "Running agents in parallel",
        ],
      },
    ],
  },
  {
    slug: "image-gen",
    number: "10",
    title: "Image generation",
    short: "Diffusion, control, and LoRA",
    blurb:
      "Latent spaces, the denoising loop, guidance, inpainting, ControlNet and adapters for image models.",
    status: "live",
    modules: [
      {
        id: "diffusion",
        title: "Diffusion",
        lessons: [
          "Images as tensors",
          "Autoencoders and latent space",
          "Diffusion: noise to image",
          "The denoising loop",
        ],
      },
      {
        id: "control",
        title: "Control",
        lessons: ["Classifier-free guidance", "Inpainting and editing", "ControlNet", "LoRA for image models"],
      },
    ],
  },
  {
    slug: "video-gen",
    number: "11",
    title: "Video generation",
    short: "Text and images into motion",
    blurb:
      "Frames are not enough. Temporal consistency, latent video, camera control and the cost of generating motion.",
    status: "live",
    modules: [
      {
        id: "motion",
        title: "Motion",
        lessons: [
          "Images over time",
          "Latent video",
          "Temporal consistency",
          "Text-to-video models",
        ],
      },
      {
        id: "control",
        title: "Control",
        lessons: ["Image-to-video and keyframes", "Camera and motion control"],
      },
    ],
  },
  {
    slug: "audio",
    number: "12",
    title: "Audio & speech",
    short: "Hearing and speaking models",
    blurb:
      "Audio as a signal, speech-to-text, text-to-speech, voice cloning, music generation and real-time voice agents.",
    status: "live",
    modules: [
      {
        id: "signal",
        title: "Signal",
        lessons: ["Audio is a waveform", "Spectrograms and tokens", "Speech-to-text"],
      },
      {
        id: "generate",
        title: "Generating speech",
        lessons: ["Text-to-speech", "Voice cloning", "Music generation", "Real-time voice agents"],
      },
    ],
  },
  {
    slug: "finetuning",
    number: "13",
    title: "Fine-tuning & LoRA",
    short: "Adapters without the myths",
    blurb:
      "When fine-tuning is the right answer, what LoRA changes, how to curate data, and how to prove it worked.",
    status: "live",
    modules: [
      {
        id: "decide",
        title: "Deciding",
        lessons: ["When to fine-tune (and when not)", "Full fine-tuning vs PEFT", "LoRA: low-rank updates"],
      },
      {
        id: "do",
        title: "Doing it",
        lessons: [
          "QLoRA and quantisation",
          "Dataset curation",
          "Training hyperparameters",
          "Evaluating a fine-tune",
          "Serving adapters",
        ],
      },
    ],
  },
  {
    slug: "mlops",
    number: "14",
    title: "MLOps for AI",
    short: "Reproducible, shippable, observable",
    blurb:
      "Experiment tracking, data versioning, pipelines, evaluation gates, containers, monitoring and cost.",
    status: "planned",
    modules: [
      {
        id: "repro",
        title: "Reproducibility",
        lessons: ["Experiment tracking", "Data versioning", "Training pipelines", "Evaluation gates"],
      },
      {
        id: "ship",
        title: "Shipping",
        lessons: ["Packaging and containers", "Serving and autoscaling", "Monitoring drift", "Cost observability"],
      },
    ],
  },
  {
    slug: "safety",
    number: "15",
    title: "Safety & red-teaming",
    short: "Break it, then defend it",
    blurb:
      "Threat models, prompt injection, jailbreaks, exfiltration, tool-use risk and defences that survive contact.",
    status: "planned",
    modules: [
      {
        id: "attack",
        title: "Attacks",
        lessons: [
          "Threat models for LLM apps",
          "Prompt injection",
          "Jailbreaks",
          "Data exfiltration",
        ],
      },
      {
        id: "defend",
        title: "Defences",
        lessons: ["Tool-use risks", "Evals and red-teaming", "Defences that hold"],
      },
    ],
  },
  {
    slug: "capstone",
    number: "16",
    title: "Capstone projects",
    short: "Build the whole thing",
    blurb:
      "Six builds that force every earlier track to connect: RAG, fine-tuning, an agent harness, a tiny GPT, image control, evals.",
    status: "planned",
    modules: [
      {
        id: "builds",
        title: "Builds",
        lessons: [
          "Ship a RAG assistant",
          "Fine-tune a small model",
          "Build an agent harness",
          "Train a tiny GPT",
          "Generate images with ControlNet",
          "Evaluate everything",
        ],
      },
    ],
  },
  {
    slug: "open-models",
    number: "17",
    title: "Open models & data",
    short: "What exists and how to choose",
    blurb:
      "Model families, licences, benchmarks, datasets and the trade-offs behind picking one. The landscape, without the hype.",
    status: "planned",
    modules: [
      {
        id: "landscape",
        title: "The landscape",
        lessons: [
          "Model families: Llama, Qwen, DeepSeek, Mistral",
          "Open weights vs open source",
          "Licences that actually matter",
        ],
      },
      {
        id: "choose",
        title: "Choosing",
        lessons: ["Reading benchmarks without being fooled", "Datasets and where they come from", "Choosing a model for a job"],
      },
    ],
  },
  {
    slug: "hardware",
    number: "18",
    title: "AI hardware & GPUs",
    short: "Why memory bandwidth rules everything",
    blurb:
      "GPU anatomy, VRAM arithmetic, bandit interconnects, training versus inference, and cost per token.",
    status: "planned",
    modules: [
      {
        id: "gpu",
        title: "The GPU",
        lessons: ["What a GPU actually does", "Memory bandwidth is the bottleneck", "VRAM arithmetic"],
      },
      {
        id: "systems",
        title: "Systems",
        lessons: ["Training vs inference hardware", "Interconnects and clusters", "Cost per token"],
      },
    ],
  },
];
