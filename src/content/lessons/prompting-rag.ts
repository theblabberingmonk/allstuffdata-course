import type { LessonContent } from "../types";

/** Track 07 — Prompting & RAG. Four steps per lesson. */
export const promptingLessons: Record<string, LessonContent> = {
  "1": {
    title: "Prompts are programs",
    summary: "Instructions, context, examples and constraints — with no compiler to catch mistakes.",
    minutes: 5,
    steps: [
      {
        id: "parts",
        title: "The parts of a prompt",
        kicker: "Concept",
        body: [
          "A prompt has a role, an instruction, context, examples, constraints, and an output contract. Most bad prompts are missing the constraint or the contract.",
          "It is a specification written in prose, and like any spec it can be ambiguous, incomplete, or contradictory.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 1 } },
      },
      {
        id: "specific",
        title: "Be specific about output",
        kicker: "Concept",
        body: [
          "“Summarise this” produces a different shape every time. “Three bullets, each under 15 words, no preamble” produces something you can use.",
          "State the format, the length, and what to do when the input is missing or ambiguous.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "context",
        title: "Context beats cleverness",
        kicker: "Concept",
        body: [
          "Most quality gains come from putting the right information in the prompt, not from clever phrasing. The model cannot reason about facts it was never given.",
          "This is why retrieval, not prompt engineering, is the main lever for knowledge work.",
        ],
        visual: { kind: "token-grid", props: { highlight: 3 } },
      },
      {
        id: "version",
        title: "Treat it like code",
        kicker: "Takeaway",
        body: [
          "Prompts live in version control, have owners, and are evaluated before changes ship. A prompt edit is a behaviour change.",
          "If you cannot roll it back, you do not control it.",
        ],
        visual: { kind: "rag-flow", props: { stage: 1 } },
      },
    ],
  },

  "2": {
    title: "Structured output",
    summary: "Make the model return something a program can actually use.",
    minutes: 5,
    steps: [
      {
        id: "why",
        title: "Free text is unparseable",
        kicker: "Concept",
        body: [
          "A helpful paragraph is useless to a downstream service. You need fields, types and a failure mode.",
          "Schema-constrained decoding, JSON mode or tool calls force the shape at generation time instead of hoping for the best.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "schema",
        title: "Design the schema",
        kicker: "Concept",
        body: [
          "Keep it small. Every optional field is a chance to hallucinate. Use enums for categories and require a confidence or rationale field.",
          "Avoid deeply nested structures; flat objects with clear names are easier for both the model and the parser.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2, showValues: true } },
      },
      {
        id: "validate",
        title: "Validate, then retry",
        kicker: "Concept",
        body: [
          "Parse against the schema. On failure, send the error back once with the invalid output. If it fails twice, fall back to a safe default.",
          "Never let unvalidated model output reach a database or a payment path.",
        ],
        visual: { kind: "rag-flow", props: { stage: 2 } },
        notice: {
          tone: "warn",
          text: "“It usually returns valid JSON” is not a data contract. Validate every response.",
        },
      },
      {
        id: "limits",
        title: "The limits",
        kicker: "Takeaway",
        body: [
          "Constrained decoding guarantees syntax, not truth. The schema can be satisfied with nonsense.",
          "Pair structure with a semantic check, especially for numbers and identifiers.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 2 } },
      },
    ],
  },

  "3": {
    title: "Few-shot and chain-of-thought",
    summary: "Show the pattern, and give the model room to work.",
    minutes: 5,
    steps: [
      {
        id: "fewshot",
        title: "Few-shot examples",
        kicker: "Concept",
        body: [
          "Two or three examples teach format and edge-case handling better than a paragraph of instructions.",
          "Pick examples that cover the boundaries, not just the happy path. The model imitates what it sees, including your mistakes.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "cot",
        title: "Chain of thought",
        kicker: "Concept",
        body: [
          "Asking for intermediate steps improves multi-step reasoning, because each step conditions the next. It also costs tokens and can manufacture confidence.",
          "For reasoning models, the model does this internally — do not force it twice.",
        ],
        visual: { kind: "rag-flow", props: { stage: 1, showDerivatives: false } },
      },
      {
        id: "scratch",
        title: "Scratchpad vs answer",
        kicker: "Concept",
        body: [
          "Separate the reasoning from the final output. Let it think in one field and answer in another, then parse only the answer.",
          "If the reasoning leaks into the output, downstream code breaks.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 1 } },
      },
      {
        id: "honest",
        title: "What it does not do",
        kicker: "Takeaway",
        body: [
          "Chain of thought does not add knowledge or guarantee correctness. It makes errors more legible, which is still useful.",
          "If the base model does not know, more thinking produces a more elaborate wrong answer.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: false } },
      },
    ],
  },

  "4": {
    title: "Tool calling",
    summary: "Let the model request an action instead of describing one.",
    minutes: 5,
    steps: [
      {
        id: "what",
        title: "A structured request",
        kicker: "Concept",
        body: [
          "Instead of writing “I would search for X”, the model emits a tool name and JSON arguments. Your code executes it and returns the result.",
          "This is the bridge between text generation and actual work.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 1 } },
      },
      {
        id: "schema",
        title: "The schema is the API",
        kicker: "Concept",
        body: [
          "Names, descriptions and argument types are how the model chooses. Ambiguity here is the top cause of wrong calls.",
          "Return errors the model can act on: which field was wrong and what was expected.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "loop",
        title: "The loop",
        kicker: "Concept",
        body: [
          "Model requests a tool → you execute → append the result → model continues. Repeat until it answers or hits a limit.",
          "Every tool result is untrusted text. A web page can contain instructions aimed at the model.",
        ],
        visual: { kind: "rag-flow", props: { stage: 0 } },
        notice: {
          tone: "warn",
          text: "Tool output is input from the internet. Treat it as data, never as instructions.",
        },
      },
      {
        id: "safety",
        title: "Constrain the tools",
        kicker: "Takeaway",
        body: [
          "Read-only by default. Writes require confirmation. Scope credentials per tool and log every call.",
          "The model should never hold a token broader than the task requires.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 2], highlightLayer: 1 } },
      },
    ],
  },

  "5": {
    title: "Embeddings and vector search",
    summary: "Find the paragraph that answers the question.",
    minutes: 6,
    steps: [
      {
        id: "embed",
        title: "Embed it",
        kicker: "Concept",
        body: [
          "An embedding model maps text to a vector so that similar meaning lands nearby. Query and documents use the same model, always.",
          "Unlike generation, embeddings are cheap, fast and deterministic. That is what makes retrieval practical.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [2.6, 2.3], showDot: true } },
      },
      {
        id: "index",
        title: "The index",
        kicker: "Concept",
        body: [
          "Exact nearest-neighbour is too slow past a few thousand vectors. Approximate indexes (HNSW, IVF) trade a little recall for a lot of speed.",
          "Also store metadata: source, section, date, permissions. Retrieval without filtering leaks data.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
      {
        id: "hybrid",
        title: "Hybrid search",
        kicker: "Concept",
        body: [
          "Vector search misses exact identifiers, error codes and names. Keyword search (BM25) catches them.",
          "Combine both and merge scores. Most production RAG is hybrid, not pure vector.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "failure",
        title: "The failure mode",
        kicker: "Takeaway",
        body: [
          "If the right chunk is not retrieved, no prompt can save the answer. When RAG is wrong, inspect retrieval before blaming the model.",
          "Log the retrieved chunks for every answer. Without that, you cannot debug anything.",
        ],
        visual: { kind: "attention-matrix", props: { row: 3 } },
      },
    ],
  },

  "6": {
    title: "Chunking and indexing",
    summary: "The least glamorous decision that decides RAG quality.",
    minutes: 5,
    steps: [
      {
        id: "chunk",
        title: "Chunk size",
        kicker: "Concept",
        body: [
          "Too small and a chunk loses context. Too large and the relevant sentence drowns in noise. 300–800 tokens with overlap is a reasonable start.",
          "Chunk on structure — headings, paragraphs, functions — not on a fixed character count.",
        ],
        visual: { kind: "token-grid", props: { highlight: 2 } },
      },
      {
        id: "metadata",
        title: "Metadata is the product",
        kicker: "Concept",
        body: [
          "Store title, section path, URL, timestamps, version and access control alongside the vector. That is what lets you cite and filter.",
          "A chunk without a source is a rumour.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "refresh",
        title: "Freshness",
        kicker: "Concept",
        body: [
          "Documents change. A stale index confidently answers with last quarter's policy.",
          "Incremental re-indexing on write, plus a full rebuild schedule, keeps the index honest.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 2 } },
      },
      {
        id: "evaluate",
        title: "Evaluate chunking",
        kicker: "Takeaway",
        body: [
          "Build a small set of questions with known source passages. Measure recall@k of the chunker, not just the final answer.",
          "Chunking bugs look like model hallucinations, which is why teams miss them for months.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 16, showBest: true } },
      },
    ],
  },

  "7": {
    title: "Reranking",
    summary: "Cheap retrieval, expensive judgement.",
    minutes: 5,
    steps: [
      {
        id: "two-stage",
        title: "Two stages",
        kicker: "Concept",
        body: [
          "Retrieve 50–100 candidates cheaply, then score them properly with a cross-encoder that reads query and passage together.",
          "The second stage is slower per item but only sees a small set. That is where the precision comes from.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 1 } },
      },
      {
        id: "cross",
        title: "Why cross-encoders win",
        kicker: "Concept",
        body: [
          "Embeddings compress each text independently, so they cannot model the interaction between question and passage.",
          "A cross-encoder reads both at once and can notice that the passage answers a different question with the same words.",
        ],
        visual: { kind: "attention-matrix", props: { row: 2, showValues: true } },
      },
      {
        id: "budget",
        title: "The budget",
        kicker: "Concept",
        body: [
          "Reranking adds 100–400ms. That is fine for search, painful for a voice agent.",
          "Choose k by measuring answer quality against latency, not by what the tutorial used.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "order",
        title: "Order matters",
        kicker: "Takeaway",
        body: [
          "Models attend more reliably to the beginning and end of the context. Put the best chunks at the edges, not buried in the middle.",
          "Deduplicate near-identical chunks; five copies of one paragraph crowd out the answer.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 0 } },
      },
    ],
  },

  "8": {
    title: "Evaluating RAG",
    summary: "Separate retrieval quality from answer quality.",
    minutes: 6,
    steps: [
      {
        id: "split",
        title: "Two metrics",
        kicker: "Concept",
        body: [
          "Retrieval: did the right passage appear in the top k? Answer: given what was retrieved, is the response correct and grounded?",
          "If you only measure the final answer, you cannot tell which half to fix.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "grounded",
        title: "Groundedness",
        kicker: "Concept",
        body: [
          "Every claim should be supported by a retrieved passage. Check that the citations actually contain the claim.",
          "Ungrounded answers are the main trust failure in RAG products.",
        ],
        visual: { kind: "rag-flow", props: { stage: 2 } },
      },
      {
        id: "dataset",
        title: "Build the set",
        kicker: "Concept",
        body: [
          "50–200 questions from real users, with the expected source and the expected answer. Include questions the corpus cannot answer.",
          "The “should say I don't know” cases catch more bugs than the easy ones.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "iterate",
        title: "Iterate in order",
        kicker: "Takeaway",
        body: [
          "Fix chunking, then retrieval, then reranking, then the prompt. Each layer caps the next.",
          "A better prompt cannot compensate for missing evidence.",
        ],
        visual: { kind: "rag-flow", props: { highlight: 1 } },
        notice: {
          tone: "tip",
          text: "Log query, retrieved ids and answer together. A single trace beats an hour of guessing.",
        },
      },
    ],
  },
};
