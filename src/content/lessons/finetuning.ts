import type { LessonContent } from "../types";

/** Track 13 — Fine-tuning & LoRA. Four steps per lesson. */
export const finetuneLessons: Record<string, LessonContent> = {
  "1": {
    title: "When to fine-tune (and when not)",
    summary: "Most “we need to fine-tune” requests are prompting or retrieval problems.",
    minutes: 5,
    steps: [
      {
        id: "wrong",
        title: "The expensive default",
        kicker: "Concept",
        body: [
          "Fine-tuning changes behaviour, not knowledge. If the model does not know your product docs, training it on chat logs will not teach it the docs.",
          "Reach for retrieval first when the problem is missing facts, and prompting first when the problem is format.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
        notice: {
          tone: "warn",
          text: "Fine-tuning on facts teaches style, not recall. It can even increase confident hallucination.",
        },
      },
      {
        id: "right",
        title: "When it is right",
        kicker: "Concept",
        body: [
          "Fine-tune when you need a consistent style, a rigid output schema, a domain-specific tone, or a small model to imitate a large one on a narrow task.",
          "Also when latency or cost forces you down to a smaller model that needs help to be good enough.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "data",
        title: "The data question",
        kicker: "Concept",
        body: [
          "You need hundreds to thousands of high-quality examples in the exact input/output format you want at inference. Not scraped chat logs.",
          "If you cannot produce 500 good examples, you do not have a fine-tuning problem yet.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "order",
        title: "The order of operations",
        kicker: "Takeaway",
        body: [
          "Prompt → retrieve → evaluate → if still failing, fine-tune → evaluate again. Each step is cheaper than the next.",
          "Skipping to fine-tuning is how teams spend a month to fix a formatting bug.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
    ],
  },

  "2": {
    title: "Full fine-tuning vs PEFT",
    summary: "Update everything, or update a tiny fraction and keep the rest frozen.",
    minutes: 5,
    steps: [
      {
        id: "full",
        title: "Full fine-tuning",
        kicker: "Concept",
        body: [
          "Every weight is updated. Maximum flexibility, maximum cost: optimizer states alone are several times the model size.",
          "For a 7B model, full fine-tuning wants 80GB+ of GPU memory before you count activations. For 70B it is a cluster.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 6, 4], highlightLayer: 2 } },
      },
      {
        id: "peft",
        title: "Parameter-efficient",
        kicker: "Concept",
        body: [
          "PEFT freezes the base model and trains a small number of new parameters. Memory drops by an order of magnitude, and you get one tiny file per task.",
          "You give up some capacity — usually fine for style and format, less fine for new capabilities.",
        ],
        visual: { kind: "lora-rank", props: { rank: 8 } },
      },
      {
        id: "methods",
        title: "The PEFT family",
        kicker: "Concept",
        body: [
          "LoRA adds low-rank matrices to existing weights. Prefix tuning prepends learned vectors. Adapters insert small bottleneck layers.",
          "LoRA won because it adds no inference latency: merge the matrices into the weights and the model is unchanged in shape.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "choice",
        title: "Choosing",
        kicker: "Takeaway",
        body: [
          "Start with QLoRA on a 7–8B model. It runs on a single 24GB GPU and answers the “is this even the right approach?” question cheaply.",
          "Only move to full fine-tuning if the adapter clearly hits a capacity ceiling.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16, interactive: true } },
      },
    ],
  },

  "3": {
    title: "LoRA: low-rank updates",
    summary: "A big weight change, approximated by two thin matrices.",
    minutes: 6,
    steps: [
      {
        id: "idea",
        title: "The assumption",
        kicker: "Concept",
        body: [
          "Fine-tuning tends to change a weight matrix in a low-rank way: the useful update lives in a small subspace, not all d×d directions.",
          "So represent the update as B·A, where B is d×r and A is r×d, with r much smaller than d.",
        ],
        visual: { kind: "lora-rank", props: { rank: 4 } },
        pseudocode: "W' = W + (alpha / r) * B @ A   # only B and A train",
      },
      {
        id: "params",
        title: "The arithmetic",
        kicker: "Concept",
        body: [
          "For a 4096×4096 weight, full training is 16.8M parameters. At rank 8, LoRA trains 65k — 0.39%.",
          "Across a whole model that is the difference between a multi-GPU job and a single consumer card.",
        ],
        visual: { kind: "lora-rank", props: { rank: 8, interactive: true } },
      },
      {
        id: "init",
        title: "Zero-init B",
        kicker: "Concept",
        body: [
          "B starts at zero, so B·A = 0 and the adapted model is exactly the original at step one. Training departs from a known-good point.",
          "The scale α/r keeps the update magnitude stable when you change rank, so learning rates transfer roughly.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1 } },
      },
      {
        id: "merge",
        title: "Merge or keep",
        kicker: "Takeaway",
        body: [
          "At inference you can merge B·A into W for zero overhead, or keep the adapter separate to swap styles per request.",
          "Serving many adapters against one base model is LoRA's real production advantage.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "4": {
    title: "QLoRA and quantisation",
    summary: "Freeze the base in 4 bits, train the adapters in 16.",
    minutes: 5,
    steps: [
      {
        id: "quantise",
        title: "Quantise the base",
        kicker: "Concept",
        body: [
          "QLoRA stores the frozen base model in 4-bit NormalFloat, cutting memory roughly 4×. The adapters remain in higher precision.",
          "Compute happens by dequantising blocks on the fly, so gradients still flow accurately into the adapters.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16 } },
      },
      {
        id: "double",
        title: "Double quantisation",
        kicker: "Concept",
        body: [
          "The quantisation constants themselves take memory. Quantising those too saves about 0.4 bits per parameter — small per weight, huge across 7B.",
          "Paged optimizers add a CPU spillover for the moments when memory spikes.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "quality",
        title: "What it costs",
        kicker: "Concept",
        body: [
          "4-bit training is slower per step and slightly worse than 16-bit, but it makes fine-tuning possible on hardware people actually own.",
          "For style and format adaptation the gap is small. For deep capability changes it shows.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 2, showValues: true } },
      },
      {
        id: "recipe",
        title: "The default recipe",
        kicker: "Takeaway",
        body: [
          "4-bit base, rank 16, α 32, learning rate 2e-4, three epochs, batch 1 with gradient accumulation. That starts most projects well.",
          "Tune rank only after you have a working eval. More rank is not automatically better.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16, interactive: true } },
        notice: {
          tone: "tip",
          text: "Watch validation loss, not training loss. LoRA overfits quickly on small datasets.",
        },
      },
    ],
  },

  "5": {
    title: "Dataset curation",
    summary: "A thousand good examples beat a hundred thousand bad ones.",
    minutes: 6,
    steps: [
      {
        id: "format",
        title: "Match the inference format",
        kicker: "Concept",
        body: [
          "Training examples must look exactly like production requests, including system prompts and edge cases. Drift here is the most common silent failure.",
          "If the model will see typos, broken JSON and multi-turn context, the dataset needs those too.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 0, showVector: true } },
      },
      {
        id: "quality",
        title: "Quality over volume",
        kicker: "Concept",
        body: [
          "One wrong label teaches the model to be wrong. Deduplicate, review a sample by hand, and remove examples you would not want imitated.",
          "Synthetic data works when it is verified. Unverified synthetic data compounds the teacher's mistakes.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 4 } },
      },
      {
        id: "balance",
        title: "Balance and coverage",
        kicker: "Concept",
        body: [
          "Cover the intents you care about, and include refusals and “I don't know” cases so the model does not learn to bluff.",
          "Class imbalance in instructions becomes style imbalance in outputs.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "split",
        title: "Hold out a real test set",
        kicker: "Takeaway",
        body: [
          "Split by conversation or user, not by message. Otherwise near-duplicates leak across the split and your eval lies.",
          "Freeze the test set before training. If you tune against it, it stops measuring anything.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, duplicate: true } },
      },
    ],
  },

  "6": {
    title: "Training hyperparameters",
    summary: "The five numbers that decide whether the run works.",
    minutes: 5,
    steps: [
      {
        id: "lr",
        title: "Learning rate",
        kicker: "Concept",
        body: [
          "For LoRA, 1e-4 to 3e-4 is the usual band — much higher than full fine-tuning because you are training fresh parameters.",
          "Too high and the adapter diverges or destroys the base behaviour. Too low and it learns nothing in your step budget.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, interactive: true } },
      },
      {
        id: "epochs",
        title: "Epochs",
        kicker: "Concept",
        body: [
          "One to three epochs is typical. Small datasets overfit in a handful of steps, and the best checkpoint is rarely the last one.",
          "Save checkpoints every N steps and evaluate them all; do not trust the final weights by default.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 22, showBest: true } },
      },
      {
        id: "batch",
        title: "Batch and accumulation",
        kicker: "Concept",
        body: [
          "Effective batch size = per-device batch × devices × accumulation steps. With LoRA, gradient accumulation is how you get a stable batch on one GPU.",
          "Sequence length matters as much as batch: attention memory grows quadratically with tokens.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "rank",
        title: "Rank and alpha",
        kicker: "Takeaway",
        body: [
          "Rank 8–32 covers most tasks. α is usually set to 2× rank so the effective scale stays near 2.",
          "Increase rank only when the loss plateaus while the model is still underfitting. Otherwise you buy overfitting.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16, interactive: true } },
      },
    ],
  },

  "7": {
    title: "Evaluating a fine-tune",
    summary: "Prove it got better without breaking everything else.",
    minutes: 5,
    steps: [
      {
        id: "baseline",
        title: "Beat the baseline",
        kicker: "Concept",
        body: [
          "Run the frozen base model on the same held-out set with the same prompt. If the adapter does not beat it, you have a regression with extra steps.",
          "Store outputs and scores. Anecdotes are not evaluation.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
      },
      {
        id: "forgetting",
        title: "Check for forgetting",
        kicker: "Concept",
        body: [
          "Fine-tuning narrows behaviour. Test general instruction following, refusal behaviour and unrelated tasks before shipping.",
          "A model that gets perfect at your task and useless at everything else is not a success.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "judge",
        title: "Automate the boring part",
        kicker: "Concept",
        body: [
          "Use a stronger model as a judge with a written rubric, then hand-check a sample. Judges have biases; calibrate them against human labels.",
          "For structured output, exact-match and schema validity are better than any judge.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "ship",
        title: "The bar to ship",
        kicker: "Takeaway",
        body: [
          "Higher task score, no meaningful regression, and a cost per request you can live with. If any of the three fails, do not ship.",
          "Keep the eval set. You will need it again next month.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },

  "8": {
    title: "Serving adapters",
    summary: "One base model, many LoRAs, and the routing in between.",
    minutes: 5,
    steps: [
      {
        id: "hotswap",
        title: "Hot-swapping",
        kicker: "Concept",
        body: [
          "Serving frameworks can load an adapter per request while keeping the base model resident. The adapter is megabytes; the base is gigabytes.",
          "That makes per-tenant customisation economically possible for the first time.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "batch",
        title: "Batching across adapters",
        kicker: "Concept",
        body: [
          "Requests for different adapters can share a batch only if the framework supports it. Otherwise you lose throughput to per-adapter batching.",
          "This is the main engineering reason to merge adapters for high-volume single-tenant deployments.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "merge",
        title: "Merge vs separate",
        kicker: "Concept",
        body: [
          "Merging is faster and simpler but freezes the adapter into the weights. Separate adapters allow switching and rollback.",
          "Rule of thumb: one tenant, merge; many tenants, keep separate.",
        ],
        visual: { kind: "lora-rank", props: { rank: 8 } },
      },
      {
        id: "ops",
        title: "The operational bits",
        kicker: "Takeaway",
        body: [
          "Version adapters like code, pin the base model by hash, and record which adapter served which request.",
          "An adapter trained against a base model you later upgrade is not portable. Treat the pair as one artefact.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
    ],
  },
};
