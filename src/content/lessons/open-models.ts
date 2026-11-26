import type { LessonContent } from "../types";

/** Track 17 — Open models & data. Four steps per lesson. */
export const openModelLessons: Record<string, LessonContent> = {
  "1": {
    title: "Model families: Llama, Qwen, DeepSeek, Mistral",
    summary: "Who ships open weights, and what each family is known for.",
    minutes: 5,
    steps: [
      {
        id: "llama",
        title: "Llama",
        kicker: "Concept",
        body: [
          "Meta's family set the template most open models follow: decoder-only transformer, RMSNorm, SwiGLU, RoPE, grouped-query attention.",
          "Sizes run from small edge models to frontier-scale sparse models. The ecosystem of fine-tunes is the real asset.",
        ],
        visual: { kind: "flow", props: { layers: [3, 5, 5, 2], highlightLayer: 2 } },
      },
      {
        id: "qwen",
        title: "Qwen",
        kicker: "Concept",
        body: [
          "Alibaba's family is strong on multilingual text, code and vision, and ships many sizes plus specialised variants.",
          "Its permissive licensing on most sizes made it a default base for fine-tuners.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "deepseek",
        title: "DeepSeek",
        kicker: "Concept",
        body: [
          "Known for mixture-of-experts models, aggressive cost efficiency, and publishing the training details most labs keep quiet.",
          "Their reasoning models popularised GRPO and verifiable-reward training in the open.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "mistral",
        title: "Mistral",
        kicker: "Takeaway",
        body: [
          "European lab with a strong small-model line and a mix of open and commercial licensing.",
          "The lesson across all four: the architecture converged years ago. Data, post-training and distribution are the differences.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
    ],
  },

  "2": {
    title: "Open weights vs open source",
    summary: "Downloadable parameters are not the same as an open project.",
    minutes: 4,
    steps: [
      {
        id: "weights",
        title: "Open weights",
        kicker: "Concept",
        body: [
          "You can download the parameters and run them. You usually cannot see the data, the code, or the full training recipe.",
          "That is enough to fine-tune, quantise and self-host. It is not enough to reproduce the model.",
        ],
        visual: { kind: "flow", props: { highlight: 0 } },
      },
      {
        id: "open",
        title: "Open source",
        kicker: "Concept",
        body: [
          "OSI-style open source would require the data and training code too. Almost no frontier model qualifies.",
          "Most “open” models are open-weight with restrictions — usable, auditable at the weights level, not reproducible.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "why",
        title: "Why it still matters",
        kicker: "Concept",
        body: [
          "Open weights mean no API dependency, no per-token price, full control over data residency, and the ability to inspect behaviour.",
          "For regulated industries that is often the deciding factor, not benchmark scores.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "cost",
        title: "The hidden cost",
        kicker: "Takeaway",
        body: [
          "Self-hosting means GPUs, ops, upgrades and evals. At low volume it is more expensive than an API.",
          "Choose open weights for control, not because “free” sounds cheaper.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 1 } },
      },
    ],
  },

  "3": {
    title: "Licences that actually matter",
    summary: "Read the terms before you build a business on the weights.",
    minutes: 5,
    steps: [
      {
        id: "types",
        title: "The families of licence",
        kicker: "Concept",
        body: [
          "Apache 2.0 and MIT are permissive. Llama-style community licences add acceptable-use terms and user thresholds. Some are non-commercial.",
          "“Open” in a blog post tells you nothing. The licence file does.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 0, showVector: true } },
      },
      {
        id: "traps",
        title: "The traps",
        kicker: "Concept",
        body: [
          "Output ownership clauses, attribution requirements, monthly-active-user thresholds, and prohibitions on using outputs to train competing models.",
          "A fine-tune inherits the base model's licence. Your adapter does not launder it.",
        ],
        visual: { kind: "flow", props: { stage: 1 } },
      },
      {
        id: "data",
        title: "Training data licences",
        kicker: "Concept",
        body: [
          "Model licences say nothing about the data inside. Copyright and dataset terms are a separate, unresolved exposure.",
          "For commercial use, get counsel rather than a Reddit thread.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 3 } },
      },
      {
        id: "checklist",
        title: "A practical checklist",
        kicker: "Takeaway",
        body: [
          "Commercial use allowed? Threshold? Attribution? Output restrictions? Redistribution of derivatives?",
          "Write the answers in your repo before you ship.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
    ],
  },

  "4": {
    title: "Reading benchmarks without being fooled",
    summary: "Contamination, saturation, and what a score actually measures.",
    minutes: 5,
    steps: [
      {
        id: "what",
        title: "What benchmarks measure",
        kicker: "Concept",
        body: [
          "A benchmark is a fixed task set with a scoring rule. It measures performance on that distribution, not general ability.",
          "MMLU measures knowledge recall on exam questions. It says little about your support bot.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "contamination",
        title: "Contamination",
        kicker: "Concept",
        body: [
          "Public test sets leak into pretraining data. A model can score well by memorising.",
          "Look for held-out variants, private test sets, and whether the lab reports them at all.",
        ],
        visual: { kind: "flow", props: { highlight: 2 } },
      },
      {
        id: "saturation",
        title: "Saturation and cherry-picking",
        kicker: "Concept",
        body: [
          "When everyone scores 90+, the benchmark stops discriminating. Newer ones are harder and less comparable.",
          "Labs report the benchmarks they win. Absence of a number is information.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
      {
        id: "own",
        title: "The only benchmark that matters",
        kicker: "Takeaway",
        body: [
          "Your own eval, on your data, with your failure modes. Fifty examples beat a leaderboard.",
          "Use public benchmarks to shortlist, then test on the job.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
      },
    ],
  },

  "5": {
    title: "Datasets and where they come from",
    summary: "The inputs that decide what a model can and cannot do.",
    minutes: 5,
    steps: [
      {
        id: "web",
        title: "Web crawls",
        kicker: "Concept",
        body: [
          "Common Crawl and similar corpora are the bulk of pretraining. They are noisy, multilingual, and legally messy.",
          "Filtering and dedup matter more than adding another trillion tokens.",
        ],
        visual: { kind: "flow", props: { highlight: 0 } },
      },
      {
        id: "curated",
        title: "Curated and licensed",
        kicker: "Concept",
        body: [
          "Books, papers, code, encyclopaedias and licensed archives improve quality per token but are expensive and often restricted.",
          "Code is disproportionately useful: it teaches structured reasoning and strict syntax.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "synthetic",
        title: "Synthetic data",
        kicker: "Concept",
        body: [
          "Generate instructions and answers with a strong model, filter, and train a smaller one. Now standard for post-training.",
          "Unverified synthetic data compounds errors and causes model collapse over generations.",
        ],
        visual: { kind: "flow", props: { stage: 2 } },
      },
      {
        id: "provenance",
        title: "Provenance",
        kicker: "Takeaway",
        body: [
          "Know where each dataset came from, what licence it carries, and whether it contains personal data.",
          "Datasheets and data cards exist because this is otherwise impossible to audit.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
    ],
  },

  "6": {
    title: "Choosing a model for a job",
    summary: "A decision procedure that starts with the constraint, not the leaderboard.",
    minutes: 5,
    steps: [
      {
        id: "constraints",
        title: "Start with constraints",
        kicker: "Concept",
        body: [
          "Latency budget, cost per request, data residency, context length, modality, and whether you can call an API at all.",
          "These eliminate most models before quality enters the conversation.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 0, showVector: true } },
      },
      {
        id: "shortlist",
        title: "Shortlist three",
        kicker: "Concept",
        body: [
          "One frontier API model, one open-weight model you can host, one small cheap model. Run your eval on all three.",
          "The cheapest model that passes is usually the right answer.",
        ],
        visual: { kind: "flow", props: { highlight: 1 } },
      },
      {
        id: "measure",
        title: "Measure the trade",
        kicker: "Concept",
        body: [
          "Quality on your eval, p50/p99 latency, cost per 1k requests, and operational burden.",
          "A 2% quality gain for 10× cost is a product decision, not an engineering one.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "revisit",
        title: "Revisit quarterly",
        kicker: "Takeaway",
        body: [
          "The frontier moves. A model that was too expensive last quarter may be cheaper than your current one.",
          "Keep the eval. Swapping models is easy; discovering you cannot measure them is not.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 24, showBest: false } },
      },
    ],
  },
};
