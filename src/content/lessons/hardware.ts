import type { LessonContent } from "../types";

/** Track 18 — AI hardware & GPUs. Four steps per lesson. */
export const hardwareLessons: Record<string, LessonContent> = {
  "1": {
    title: "What a GPU actually does",
    summary: "Thousands of slow lanes instead of a few fast ones.",
    minutes: 5,
    steps: [
      {
        id: "cores",
        title: "Many small cores",
        kicker: "Concept",
        body: [
          "A CPU has a dozen complex cores optimised for branches and latency. A GPU has thousands of simple cores optimised for throughput.",
          "Matrix multiplication is the perfect GPU workload: enormous, regular, and embarrassingly parallel.",
          "At the hardware level it is a pipeline. Fetch, decode, execute, write back — with many warps in flight so no stage waits.",
        ],
        visual: { kind: "gpu-pipeline", props: { compact: true } },
      },
      {
        id: "tensor",
        title: "Tensor cores",
        kicker: "Concept",
        body: [
          "Modern GPUs have specialised units for small matrix multiplies — the exact operation in a transformer. They are why fp16 and bf16 are fast.",
          "Using the wrong precision can leave most of the chip idle.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "multiply", stage: 1 } },
      },
      {
        id: "execution",
        title: "Kernels and scheduling",
        kicker: "Concept",
        body: [
          "Work runs as kernels launched by the host. Small kernels leave the GPU waiting; large ones keep it busy.",
          "This is why batching matters: more work per launch, higher utilisation.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "reality",
        title: "Utilisation is the metric",
        kicker: "Takeaway",
        body: [
          "“The GPU is at 100%” means it is busy, not that it is efficient. Memory stalls still count as busy.",
          "Measure achieved FLOPs against the chip's peak. Most workloads sit far below it.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 1 } },
      },
    ],
  },

  "2": {
    title: "Memory bandwidth is the bottleneck",
    summary: "Decode is a data-moving problem, not a maths problem.",
    minutes: 6,
    steps: [
      {
        id: "bytes",
        title: "Bytes per token",
        kicker: "Concept",
        body: [
          "To generate one token, every weight must be read at least once. A 7B model in fp16 moves ~14GB per token.",
          "An H100 has ~3TB/s of memory bandwidth, so the theoretical ceiling is a few hundred tokens per second no matter how fast the maths is.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
        pseudocode: "max_tps ≈ bandwidth / model_bytes",
      },
      {
        id: "compute",
        title: "Compute vs memory bound",
        kicker: "Concept",
        body: [
          "Prefill is compute-bound: many tokens share one weight read. Decode is memory-bound: one token reads everything.",
          "That is why the same GPU is efficient at prefill and wasteful at single-sequence decode.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 12, showBest: false } },
      },
      {
        id: "levers",
        title: "What actually helps",
        kicker: "Concept",
        body: [
          "Quantise the weights, batch more sequences, cache the KV, and use speculative decoding to produce more tokens per read.",
          "All four reduce bytes moved per useful token.",
        ],
        visual: { kind: "flow", props: { highlight: 2 } },
      },
      {
        id: "implication",
        title: "Why small models win on cost",
        kicker: "Takeaway",
        body: [
          "Two models with the same quality: the smaller one is cheaper in proportion to its weights.",
          "This is the economic force behind distillation and mixture-of-experts.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
    ],
  },

  "3": {
    title: "VRAM arithmetic",
    summary: "The back-of-envelope that tells you if it fits.",
    minutes: 5,
    steps: [
      {
        id: "weights",
        title: "Weights",
        kicker: "Concept",
        body: [
          "Parameters × bytes per parameter. 7B fp16 = 14GB, 4-bit ≈ 3.5GB, fp32 = 28GB.",
          "Add 1–3GB for the runtime and allocator overhead before anything else.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "cache",
        title: "KV cache",
        kicker: "Concept",
        body: [
          "2 × layers × kv_heads × head_dim × tokens × bytes. It grows with context and concurrency, not with parameter count.",
          "At long context the cache can exceed the weights.",
        ],
        visual: { kind: "flow", props: { highlight: 1, title: "VRAM BUDGET", stages: ["Weights", "KV cache", "Activations"] } },
      },
      {
        id: "activation",
        title: "Activations",
        kicker: "Concept",
        body: [
          "Inference activations are small. Training activations are huge because every layer's intermediate values are kept for backprop.",
          "Gradient checkpointing trades compute for memory by recomputing them.",
        ],
        visual: { kind: "flow", props: { highlight: 2, title: "VRAM BUDGET", stages: ["Weights", "KV cache", "Activations"] } },
      },
      {
        id: "budget",
        title: "Do the sum",
        kicker: "Takeaway",
        body: [
          "Weights + cache + overhead must fit, with headroom for fragmentation. If it is close, it will OOM under load.",
          "Write the numbers down before renting the GPU.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },

  "4": {
    title: "Training vs inference hardware",
    summary: "Different bottlenecks, different machines.",
    minutes: 5,
    steps: [
      {
        id: "training",
        title: "Training",
        kicker: "Concept",
        body: [
          "Needs compute, fast interconnects, and lots of memory for activations and optimizer state. Clusters of high-end GPUs with NVLink.",
          "Failure handling matters: a run that dies at hour 300 is an expensive lesson.",
        ],
        visual: { kind: "flow", props: { layers: [6, 10, 6], highlightLayer: 1 } },
      },
      {
        id: "inference",
        title: "Inference",
        kicker: "Concept",
        body: [
          "Needs memory bandwidth and enough capacity to absorb bursts. Often older or smaller GPUs, plus quantisation.",
          "Throughput per dollar beats peak FLOPs.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "edge",
        title: "Edge",
        kicker: "Concept",
        body: [
          "Phones, laptops and NPUs have tight memory and power budgets. Small quantised models, aggressive pruning, no long context.",
          "A model that runs at 5 tokens/sec on a phone is a different product from one at 50.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "choose",
        title: "Match the machine to the job",
        kicker: "Takeaway",
        body: [
          "Do not buy training hardware for inference. A100/H100 clusters are wasted on low-volume chat.",
          "Rent for training, own or rent smaller for serving — and measure utilisation first.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 0 } },
      },
    ],
  },

  "5": {
    title: "Interconnects and clusters",
    summary: "At scale, the network becomes part of the model.",
    minutes: 5,
    steps: [
      {
        id: "nvlink",
        title: "NVLink",
        kicker: "Concept",
        body: [
          "GPUs inside a node talk over NVLink at hundreds of GB/s. That is fast enough for tensor parallelism on a single layer.",
          "Cross-node ethernet or InfiniBand is an order of magnitude slower.",
        ],
        visual: { kind: "flow", props: { layers: [4, 8, 4], highlightLayer: 1 } },
      },
      {
        id: "parallel",
        title: "Four kinds of parallelism",
        kicker: "Concept",
        body: [
          "Data parallel: copy the model, split the batch. Tensor parallel: split each layer. Pipeline parallel: split layers into stages. Expert parallel: split MoE experts.",
          "Each has a different communication pattern and a different failure mode.",
        ],
        visual: { kind: "flow", props: { highlight: 2 } },
      },
      {
        id: "bottleneck",
        title: "Communication is the tax",
        kicker: "Concept",
        body: [
          "Gradient all-reduce at the end of each step can dominate. Overlap compute and communication or the cluster sits idle.",
          "This is why topology-aware scheduling matters as much as GPU count.",
        ],
        visual: { kind: "flow", props: { stage: 3, showDerivatives: true } },
      },
      {
        id: "practical",
        title: "Practical advice",
        kicker: "Takeaway",
        body: [
          "Fewer, better-connected GPUs often beat more, poorly connected ones. Measure scaling efficiency, not headline FLOPS.",
          "If doubling GPUs gives 1.2× throughput, fix the network before buying more.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
    ],
  },

  "6": {
    title: "Cost per token",
    summary: "The one number that makes hardware decisions legible.",
    minutes: 5,
    steps: [
      {
        id: "formula",
        title: "The formula",
        kicker: "Concept",
        body: [
          "Cost per million tokens = GPU hourly price ÷ (tokens per second × 3600) × 1,000,000.",
          "Use achieved throughput at your real batch size, not a benchmark peak.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
        pseudocode: "cost_1m = price_per_hour / (tps * 3600) * 1e6",
      },
      {
        id: "utilisation",
        title: "Utilisation dominates",
        kicker: "Concept",
        body: [
          "A $3/hr GPU at 10% utilisation costs 10× more per token than the same GPU at 100%.",
          "Traffic shaping, batching and scale-to-zero matter more than the chip generation.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "hidden",
        title: "Hidden costs",
        kicker: "Concept",
        body: [
          "Idle replicas, model load time, retries, failed generations, observability, and the engineer on call.",
          "Include them or the spreadsheet lies.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "compare",
        title: "API vs self-host",
        kicker: "Takeaway",
        body: [
          "Below roughly 30–40% sustained utilisation, an API is usually cheaper. Above it, self-hosting wins.",
          "The crossover moves with model size and context length. Compute yours.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },
};
