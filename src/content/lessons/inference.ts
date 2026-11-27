import type { LessonContent } from "../types";

/** Track 06 — Inference & serving. Four steps per lesson. */
export const inferenceLessons: Record<string, LessonContent> = {
  "1": {
    title: "Prefill vs decode",
    summary: "Two phases with completely different bottlenecks.",
    minutes: 5,
    steps: [
      {
        id: "prefill",
        title: "Prefill",
        kicker: "Concept",
        body: [
          "The model reads the whole prompt at once. All tokens are processed in parallel, so the GPU is busy with big matrix multiplies.",
          "Prefill is compute-bound. It is also where the latency of a long prompt comes from, and it happens before you see a single word.",
        ],
        visual: { kind: "attention-matrix", props: { row: 5 } },
      },
      {
        id: "decode",
        title: "Decode",
        kicker: "Concept",
        body: [
          "Generating output is one token at a time. Each step does a full forward pass for a single new token, reusing cached state.",
          "Decode is memory-bandwidth-bound: the GPU moves gigabytes of weights to produce one token. That is why tokens/sec is roughly bandwidth ÷ model size.",
        ],
        visual: { kind: "attention-matrix", props: { row: 5, mask: true } },
      },
      {
        id: "ttft",
        title: "Time to first token",
        kicker: "Concept",
        body: [
          "TTFT is prefill plus the first decode step. Tokens per second is the decode rate. They are separate numbers and users feel both.",
          "A long prompt makes TTFT worse; a big model makes the decode rate worse. Optimise the one your product is judged on.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "batching",
        title: "Why batching helps",
        kicker: "Takeaway",
        body: [
          "Decode wastes bandwidth on one sequence. Batch 32 sequences and you move the weights once for 32 tokens.",
          "That is the entire economic argument for continuous batching: same weights, many more tokens per second.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Queue", "Batch", "Decode"] } },
      },
    ],
  },

  "2": {
    title: "KV cache",
    summary: "The memory that makes chat possible, and the reason long context is expensive.",
    minutes: 6,
    steps: [
      {
        id: "why",
        title: "Recomputing is wasteful",
        kicker: "Concept",
        body: [
          "Without a cache, generating token 100 would re-run attention over all 99 previous tokens, every step. Quadratic work for linear output.",
          "So we store the keys and values for every past token and append one new pair per step.",
        ],
        visual: { kind: "kv-cache", props: { highlight: 5 } },
      },
      {
        id: "size",
        title: "The size",
        kicker: "Concept",
        body: [
          "KV bytes = 2 · layers · heads · head_dim · tokens · bytes_per_value. For Llama-3-8B at 8k context in fp16 that is about 1GB per sequence.",
          "Forty concurrent users at 32k context do not fit on one 80GB GPU, no matter how small the weights are.",
        ],
        visual: { kind: "kv-cache", props: { highlight: 7 } },
        pseudocode: "kv = 2 * L * H * D * T * bytes",
      },
      {
        id: "gqa",
        title: "Grouped-query attention",
        kicker: "Concept",
        body: [
          "Share one key/value head across several query heads. Llama-3 uses 32 query heads and 8 KV heads, cutting cache size 4× for almost no quality loss.",
          "Multi-query attention goes further: one KV head for all queries.",
        ],
        visual: { kind: "attention-matrix", props: { row: 2, mask: false } },
      },
      {
        id: "paging",
        title: "Paged attention",
        kicker: "Takeaway",
        body: [
          "Naive allocation reserves the maximum context per request and wastes most of it. PagedAttention stores the cache in fixed-size blocks, like virtual memory.",
          "That is the core trick behind vLLM's throughput. It is an operating-systems idea applied to GPUs.",
        ],
        visual: { kind: "kv-cache", props: { highlight: 2 } },
      },
    ],
  },

  "3": {
    title: "Batching and throughput",
    summary: "Static, dynamic, and continuous batching — and what each does to latency.",
    minutes: 5,
    steps: [
      {
        id: "static",
        title: "Static batching",
        kicker: "Concept",
        body: [
          "Collect N requests, pad them to the longest prompt, run them together, return when all finish.",
          "Simple, and wasteful: short requests wait for long ones, and padding burns compute on nothing.",
        ],
        visual: { kind: "flow", props: { highlight: 0, stages: ["Requests", "Batch", "Return"] } },
      },
      {
        id: "continuous",
        title: "Continuous batching",
        kicker: "Concept",
        body: [
          "Add and remove sequences at every decode step. When one finishes, a new request takes its slot immediately.",
          "Throughput jumps several-fold. Latency for an individual request can rise under load, which is the trade you are managing.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Requests", "Batch", "Return"] } },
      },
      {
        id: "load",
        title: "The latency–throughput curve",
        kicker: "Concept",
        body: [
          "At low load, more batch means more throughput and similar latency. Near saturation, queueing explodes and p99 falls off a cliff.",
          "Capacity planning is choosing where on that curve you are willing to live.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "measure",
        title: "What to measure",
        kicker: "Takeaway",
        body: [
          "Throughput (tokens/sec/GPU) is a cost metric. TTFT, inter-token latency and p99 are product metrics.",
          "A system optimised only for throughput will feel terrible to a single user.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 22, showBest: false } },
      },
    ],
  },

  "4": {
    title: "GPU memory arithmetic",
    summary: "Weights, activations, cache, and why your model does not fit.",
    minutes: 6,
    steps: [
      {
        id: "weights",
        title: "Weights first",
        kicker: "Concept",
        body: [
          "A model needs parameters × bytes per parameter just to exist. 8B at fp16 is 16GB; at 4-bit it is about 4GB.",
          "Add 20–30% for the runtime, CUDA context and fragmentation before you count anything else.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
        pseudocode: "8e9 params * 2 bytes = 16 GB",
      },
      {
        id: "cache",
        title: "KV cache second",
        kicker: "Concept",
        body: [
          "The cache scales with context and concurrency, not with model size. It is usually what actually limits batch size.",
          "A 70B model at 4-bit may fit, then serve two users because the cache eats the rest.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Weights", "KV cache", "Overhead"] } },
      },
      {
        id: "training",
        title: "Training is worse",
        kicker: "Concept",
        body: [
          "Training needs weights, gradients, optimizer states and activations. Adam alone is two extra copies of the parameters.",
          "Rule of thumb: ~16–20 bytes per parameter for full fine-tuning, versus ~2 for inference.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
      {
        id: "fit",
        title: "Making it fit",
        kicker: "Takeaway",
        body: [
          "Quantise weights, shrink the cache with GQA, page the cache, offload to CPU, or shard across GPUs.",
          "Every one of these trades latency or quality for memory. There is no free lunch, only a budget.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
    ],
  },

  "5": {
    title: "Sampling: temperature, top-p",
    summary: "The knobs that turn a distribution into text.",
    minutes: 5,
    steps: [
      {
        id: "temperature",
        title: "Temperature",
        kicker: "Concept",
        body: [
          "Divide logits by T before softmax. T < 1 sharpens the distribution; T > 1 flattens it; T = 0 is greedy.",
          "It changes variance, not correctness. A model that does not know the answer will be confidently wrong at any temperature.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
      },
      {
        id: "topp",
        title: "Top-p and top-k",
        kicker: "Concept",
        body: [
          "Top-k keeps the k most likely tokens. Top-p keeps the smallest set whose probability sums to p, so the candidate count adapts to confidence.",
          "Top-p is usually the better default: it truncates hard when the model is sure and stays open when it is not.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2 } },
      },
      {
        id: "penalties",
        title: "Repetition penalties",
        kicker: "Concept",
        body: [
          "Penalise tokens already used, or track frequency. It reduces loops and also reduces correct repetition — lists and code suffer first.",
          "If you need deterministic output, use temperature 0 and a seed, not aggressive penalties.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "choose",
        title: "Choosing defaults",
        kicker: "Takeaway",
        body: [
          "Extraction and code: T=0, top-p=1. Chat: T=0.7, top-p=0.95. Creative writing: T=1.0, top-p=1.0.",
          "Change one parameter at a time and evaluate with your own task, not a vibe check.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
    ],
  },

  "6": {
    title: "Quantisation",
    summary: "Fewer bits per weight, more model per GPU.",
    minutes: 5,
    steps: [
      {
        id: "what",
        title: "What it is",
        kicker: "Concept",
        body: [
          "Store weights (and sometimes activations) at lower precision: fp16 → int8 → 4-bit. The maths stays similar; the memory shrinks.",
          "At 4-bit an 8B model is ~4GB instead of 16GB, which is the difference between a server and a laptop.",
        ],
        visual: { kind: "quant-scale", props: { highlight: 3 } },
      },
      {
        id: "methods",
        title: "The methods",
        kicker: "Concept",
        body: [
          "GPTQ and AWQ quantise weights with calibration data. GGUF/k-quants target CPU and mixed hardware. Bitsandbytes does on-the-fly 4/8-bit.",
          "Quality loss is usually small at 8-bit, modest at 4-bit, and obvious below that for small models.",
        ],
        visual: { kind: "quant-scale", props: { highlight: 2 } },
      },
      {
        id: "speed",
        title: "It is not always faster",
        kicker: "Concept",
        body: [
          "Decode is bandwidth-bound, so smaller weights mean fewer bytes moved per token — usually faster. But dequantisation costs compute.",
          "On some GPUs 4-bit kernels are slower than fp16. Measure on your hardware, not on a blog post.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "eval",
        title: "Evaluate after quantising",
        kicker: "Takeaway",
        body: [
          "Quantisation degrades reasoning, long-context recall and rare languages before it degrades fluency.",
          "Run your own eval before and after. “It looks fine” is not a measurement.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
      },
    ],
  },

  "7": {
    title: "Speculative decoding",
    summary: "A small model guesses, the big model checks.",
    minutes: 5,
    steps: [
      {
        id: "idea",
        title: "Draft, then verify",
        kicker: "Concept",
        body: [
          "A small draft model proposes several tokens. The large model scores them all in one forward pass and accepts the ones it agrees with.",
          "Because verification is parallel, you can produce multiple tokens per expensive step.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Draft", "Verify", "Accept"] } },
      },
      {
        id: "accept",
        title: "Acceptance",
        kicker: "Concept",
        body: [
          "A rejection sampling rule keeps the output distribution exactly equal to the target model's. This is not an approximation.",
          "The speedup is bounded by how often the draft agrees. On predictable text, 2–3× is realistic.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "variants",
        title: "Variants",
        kicker: "Concept",
        body: [
          "Medusa adds extra prediction heads instead of a separate model. Lookahead decoding and n-gram drafting skip the draft model entirely.",
          "All of them trade extra memory or compute for fewer sequential steps.",
        ],
        visual: { kind: "flow", props: { highlight: 0, stages: ["Medusa", "Lookahead", "N-gram"] } },
      },
      {
        id: "when",
        title: "When it pays",
        kicker: "Takeaway",
        body: [
          "It helps most when decode is bandwidth-bound and the task is predictable: code completion, summarisation, structured output.",
          "It hurts when the draft model is wrong constantly or memory is already tight.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 1 } },
      },
    ],
  },

  "8": {
    title: "Latency and cost budgets",
    summary: "Do the arithmetic before you pick a model.",
    minutes: 6,
    steps: [
      {
        id: "budget",
        title: "Start from the product",
        kicker: "Concept",
        body: [
          "A chat reply needs a first token in under a second. A voice agent needs under 500ms. A batch summariser can take minutes.",
          "Write the budget down as numbers before choosing hardware or a model.",
        ],
        visual: { kind: "latency-budget", props: { highlight: 2 } },
      },
      {
        id: "arithmetic",
        title: "Cost per million tokens",
        kicker: "Concept",
        body: [
          "Cost ≈ (GPU $/hour) ÷ (tokens per second × 3600) × 1,000,000. At $2/hr and 2,000 tok/s, that is about $0.28 per million output tokens.",
          "Add idle time, retries, prefill and the fact that nobody runs at 100% utilisation.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
        pseudocode: "cost_per_1m = (usd_per_hour / (tps * 3600)) * 1e6",
      },
      {
        id: "levers",
        title: "The levers",
        kicker: "Concept",
        body: [
          "Smaller model, quantisation, bigger batches, prefix caching, speculative decoding, shorter outputs, and routing easy requests to a cheap model.",
          "Routing is usually the biggest win and the least discussed.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Cap", "Cache", "Route"] } },
      },
      {
        id: "honest",
        title: "The honest spreadsheet",
        kicker: "Takeaway",
        body: [
          "Self-hosting is cheaper only above a utilisation threshold. Below it, an API is cheaper than an idle GPU.",
          "Model the whole system, including the engineer who maintains it.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 24, showBest: false } },
      },
    ],
  },

  "9": {
    title: "Serving architectures",
    summary: "The shapes of an inference stack, from one GPU to a fleet.",
    minutes: 5,
    steps: [
      {
        id: "single",
        title: "Single GPU",
        kicker: "Concept",
        body: [
          "One process, one model, continuous batching. That covers most internal tools and many products.",
          "If the model fits and traffic is modest, stop here. Complexity is not a virtue.",
        ],
        visual: { kind: "flow", props: { highlight: 0, stages: ["Router", "Replicas", "GPUs"] } },
      },
      {
        id: "replicas",
        title: "Replicas and a queue",
        kicker: "Concept",
        body: [
          "Multiple GPU replicas behind a router. Prefix-aware routing sends requests with the same system prompt to the same replica so the KV cache can be reused.",
          "A queue in front absorbs bursts and gives you a place to enforce timeouts.",
        ],
        visual: { kind: "flow", props: { highlight: 1, stages: ["Router", "Prefix cache", "Replica"] } },
      },
      {
        id: "sharding",
        title: "When it does not fit",
        kicker: "Concept",
        body: [
          "Tensor parallelism splits each layer across GPUs. Pipeline parallelism splits layers into stages. Expert parallelism splits MoE experts.",
          "Each adds communication. NVLink is fast; ethernet is not. Topology becomes the model's problem.",
        ],
        visual: { kind: "flow", props: { highlight: 0, stages: ["Tensor", "Pipeline", "Expert"] } },
      },
      {
        id: "ops",
        title: "The operational surface",
        kicker: "Takeaway",
        body: [
          "Warm pools, model loading time, rolling upgrades, admission control, per-tenant quotas and observability.",
          "Most inference incidents are capacity and deployment incidents, not model incidents.",
        ],
        visual: { kind: "flow", props: { highlight: 2, stages: ["Warm pool", "Rollout", "Quotas"] } },
      },
    ],
  },
};
