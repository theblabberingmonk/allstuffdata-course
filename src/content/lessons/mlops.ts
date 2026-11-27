import type { LessonContent } from "../types";

/** Track 14 — MLOps for AI. Four steps per lesson. */
export const mlopsLessons: Record<string, LessonContent> = {
  "1": {
    title: "Experiment tracking",
    summary: "If you cannot reproduce last week's run, you do not have a result.",
    minutes: 5,
    steps: [
      {
        id: "what",
        title: "What to record",
        kicker: "Concept",
        body: [
          "Code version, data version, hyperparameters, seed, metrics over time, and the artefact. That is the minimum for a reproducible run.",
          "Also record the environment: CUDA, driver, library versions. “It worked on the other machine” is not a result.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "tool",
        title: "Tools",
        kicker: "Concept",
        body: [
          "MLflow, Weights & Biases, Neptune or a plain database. The tool matters less than the habit of logging every run.",
          "A shared run list turns tuning from folklore into comparison.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 1 } },
      },
      {
        id: "compare",
        title: "Compare properly",
        kicker: "Concept",
        body: [
          "One variable at a time, same eval set, same seed policy. Comparing runs that differ in three ways teaches nothing.",
          "Log the eval set hash. Silent eval changes are the most common fake improvement.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: true } },
      },
      {
        id: "artefact",
        title: "The artefact is the output",
        kicker: "Takeaway",
        body: [
          "A run that produced numbers but no loadable checkpoint cannot be shipped or audited.",
          "Store the adapter, tokenizer and config together. They are one object.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
    ],
  },

  "2": {
    title: "Data versioning",
    summary: "Models are cheap to copy. Datasets are not.",
    minutes: 5,
    steps: [
      {
        id: "why",
        title: "Why it matters",
        kicker: "Concept",
        body: [
          "Same code, same hyperparameters, different data snapshot — different model. Without data versioning you cannot reproduce anything.",
          "Text datasets also drift as sources update or get deleted.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "how",
        title: "How to version",
        kicker: "Concept",
        body: [
          "Hash files, store manifests, and point to immutable snapshots. DVC, lakeFS or object storage with content hashes all work.",
          "Never version by filename. `data_final_v2.csv` is a cry for help.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
      {
        id: "lineage",
        title: "Lineage",
        kicker: "Concept",
        body: [
          "Every training run should name its dataset version, and every dataset version should name the sources and filters that made it.",
          "When a model misbehaves, lineage tells you which rows to inspect.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 2 } },
      },
      {
        id: "privacy",
        title: "Deletion is a feature",
        kicker: "Takeaway",
        body: [
          "If a user asks to be forgotten, you need to remove their data and retrain — or prove the model does not depend on it.",
          "Lineage is how you answer that question in days instead of months.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "3": {
    title: "Training pipelines",
    summary: "From notebook to a job that runs the same way every time.",
    minutes: 5,
    steps: [
      {
        id: "stages",
        title: "Stages",
        kicker: "Concept",
        body: [
          "Ingest → validate → transform → train → evaluate → register. Each stage writes an artefact the next one consumes.",
          "A pipeline is reproducible when rerunning it on the same inputs gives the same output.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 1 } },
      },
      {
        id: "orchestrate",
        title: "Orchestration",
        kicker: "Concept",
        body: [
          "Airflow, Prefect, Dagster, Kubeflow or a Makefile. For small teams, a Makefile plus a container is enough and much easier to debug.",
          "Do not adopt a platform you cannot operate.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
      {
        id: "caching",
        title: "Caching and retries",
        kicker: "Concept",
        body: [
          "Skip stages whose inputs have not changed. Retry transient failures with backoff, but never silently ignore a failed validation.",
          "A failed data check should stop the pipeline, not train on garbage.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 2 } },
      },
      {
        id: "small",
        title: "Start small",
        kicker: "Takeaway",
        body: [
          "One command that runs the whole thing on a sample beats a beautiful DAG nobody uses.",
          "Automate the path you actually take, then add the platform.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 2 } },
      },
    ],
  },

  "4": {
    title: "Evaluation gates",
    summary: "A model that cannot pass the gate cannot be deployed.",
    minutes: 5,
    steps: [
      {
        id: "gate",
        title: "The gate",
        kicker: "Concept",
        body: [
          "A fixed eval suite, a pass threshold, and a blocking check in CI. No manual “looks fine” override on the main branch.",
          "Gates should run on every candidate, including small changes.",
        ],
        visual: { kind: "gate-diagram", props: { pass: true } },
      },
      {
        id: "subset",
        title: "Fast and full suites",
        kicker: "Concept",
        body: [
          "A 5-minute smoke suite on every commit, a full suite nightly or before release.",
          "The fast suite must still catch the regressions you care about, or it is theatre.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 1 } },
      },
      {
        id: "dimensions",
        title: "More than accuracy",
        kicker: "Concept",
        body: [
          "Quality, latency, cost, safety and refusal behaviour. A model that is 2% better and 3× slower may fail the gate.",
          "Encode the product constraints as assertions.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "rollback",
        title: "Rollback",
        kicker: "Takeaway",
        body: [
          "Keep the previous model loadable and the routing switch instant. A gate you cannot roll back from is only half a gate.",
          "Deploy behind a flag and canary the traffic.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
    ],
  },

  "5": {
    title: "Packaging and containers",
    summary: "The model is one file. The system is the deliverable.",
    minutes: 5,
    steps: [
      {
        id: "image",
        title: "One image",
        kicker: "Concept",
        body: [
          "Pin CUDA, Python, PyTorch and model versions in a single image. Reproducibility starts at the container boundary.",
          "Keep the image small; large images slow every deploy and every autoscale event.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 0 } },
      },
      {
        id: "weights",
        title: "Weights outside the image",
        kicker: "Concept",
        body: [
          "Bake the code, mount or download the weights. A 20GB image rebuild for a new adapter is waste.",
          "Verify checksums on load. Silent corruption produces plausible nonsense.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "config",
        title: "Config, not code",
        kicker: "Concept",
        body: [
          "Model id, adapter, context limit, sampling defaults and feature flags live in config that can change without a build.",
          "Secrets come from the environment or a vault. Never from the image.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
      {
        id: "envs",
        title: "Same artefact everywhere",
        kicker: "Takeaway",
        body: [
          "The image you tested is the image you ship. No rebuilding between staging and production.",
          "If staging and prod differ, you tested a different system.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
    ],
  },

  "6": {
    title: "Serving and autoscaling",
    summary: "GPUs scale slowly and cost by the hour. Plan for it.",
    minutes: 6,
    steps: [
      {
        id: "warm",
        title: "Cold starts are brutal",
        kicker: "Concept",
        body: [
          "Loading a model can take minutes. Scale-to-zero sounds efficient until every first request takes 90 seconds.",
          "Keep a warm minimum pool for user-facing services and accept the idle cost.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 1 } },
      },
      {
        id: "signals",
        title: "Scale on the right signal",
        kicker: "Concept",
        body: [
          "CPU is a poor proxy for GPU work. Scale on queue depth, tokens per second, or time-to-first-token.",
          "Also cap concurrency per replica; oversubscription destroys latency for everyone.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 14, showBest: false } },
      },
      {
        id: "burst",
        title: "Bursts",
        kicker: "Concept",
        body: [
          "Queue and shed load explicitly. A 503 with a retry-after is better than a request that times out after two minutes.",
          "Per-tenant quotas stop one customer from consuming the fleet.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "plan",
        title: "Capacity planning",
        kicker: "Takeaway",
        body: [
          "Model peak QPS, tokens per request, and p99 budget. Derive replicas from measured throughput, then add headroom.",
          "Re-measure after every model or prompt change.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },

  "7": {
    title: "Monitoring drift",
    summary: "Models do not crash. They quietly stop being right.",
    minutes: 5,
    steps: [
      {
        id: "inputs",
        title: "Input drift",
        kicker: "Concept",
        body: [
          "Users change, prompts change, upstream data changes. Track the distribution of request length, language, intent and refusal rate.",
          "A sudden shift in inputs is an early warning, often before quality drops.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "outputs",
        title: "Output monitoring",
        kicker: "Concept",
        body: [
          "Sample outputs, run automated checks, and track schema failures, empty answers and safety flags.",
          "Full human review does not scale; stratified sampling does.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 1 } },
      },
      {
        id: "feedback",
        title: "Feedback loops",
        kicker: "Concept",
        body: [
          "Thumbs, edits, escalations and retries are all labels. Wire them to traces so you can inspect the actual prompt.",
          "Feedback without the trace is a complaint, not data.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 2 } },
      },
      {
        id: "alert",
        title: "Alert on symptoms",
        kicker: "Takeaway",
        body: [
          "Low groundedness, rising refusal, latency spikes and cost per request are better alerts than “model accuracy”.",
          "Tie each alert to a runbook that names the owner.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 30, showBest: true } },
      },
    ],
  },

  "8": {
    title: "Cost observability",
    summary: "Attribute every token to a team, feature and customer.",
    minutes: 5,
    steps: [
      {
        id: "attribute",
        title: "Attribution",
        kicker: "Concept",
        body: [
          "Tag every request with tenant, feature, model, prompt version and token counts. Without tags, the bill is one opaque number.",
          "Most surprise costs come from a single retry loop or an accidental frontier model in a batch job.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "unit",
        title: "Unit economics",
        kicker: "Concept",
        body: [
          "Cost per active user, per conversation, per resolved ticket. A falling absolute cost can hide worsening unit economics.",
          "Track it weekly, not at the end of the quarter.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "guard",
        title: "Budgets and caps",
        kicker: "Concept",
        body: [
          "Per-tenant spend limits, per-request token caps, and alerts at 50/80/100% of budget.",
          "An agent loop without a cap is an unbounded invoice.",
        ],
        visual: { kind: "ml-pipeline", props: { stage: 1 } },
      },
      {
        id: "optimise",
        title: "Optimise in order",
        kicker: "Takeaway",
        body: [
          "Route easy requests to a cheap model, cache repeated prompts, shorten outputs, then quantise, then self-host.",
          "In that order, each step is cheaper to implement than the next.",
        ],
        visual: { kind: "ml-pipeline", props: { highlight: 2 } },
      },
    ],
  },
};
