import type { LessonContent } from "../types";

/** Track 08 — Agents & harness. Four steps per lesson. */
export const agentLessons: Record<string, LessonContent> = {
  "1": {
    title: "What makes an agent",
    summary: "A model, a loop, tools, and a goal it can fail at.",
    minutes: 5,
    steps: [
      {
        id: "definition",
        title: "Beyond one call",
        kicker: "Concept",
        body: [
          "A chat completion takes input and returns output. An agent takes a goal, decides on an action, observes the result, and repeats until it stops.",
          "The defining property is not intelligence. It is the loop: the model's output can change its next input.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "parts",
        title: "The four parts",
        kicker: "Concept",
        body: [
          "A model that can emit structured actions, a set of tools it is allowed to call, a loop that executes them, and a stopping condition.",
          "Remove any one and it is not an agent: it is a prompt, a script, or an unbounded money fire.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "tools",
        title: "Tools are the world",
        kicker: "Concept",
        body: [
          "An agent with no tools can only talk. Search, code execution, file access and APIs are what let it affect reality.",
          "Every tool is a capability and an attack surface at the same time.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 2], highlightLayer: 1 } },
      },
      {
        id: "honest",
        title: "When not to use one",
        kicker: "Takeaway",
        body: [
          "If a fixed workflow solves the problem, use the workflow. Agents are for cases where the steps cannot be known in advance.",
          "Most “agent” products are a workflow with an LLM step. That is usually the right engineering choice.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
        notice: {
          tone: "warn",
          text: "Agents fail in ways workflows cannot: loops, wrong tool calls, and confident partial completion.",
        },
      },
    ],
  },

  "2": {
    title: "The agent loop",
    summary: "Think, act, observe — and know when to stop.",
    minutes: 6,
    steps: [
      {
        id: "loop",
        title: "Think, act, observe",
        kicker: "Concept",
        body: [
          "The model receives the conversation plus tool results, reasons about the next action, emits a tool call, and waits for the result.",
          "The result is appended to the transcript and the model runs again. Everything is just turns in a growing context.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
        pseudocode: "while not done:\n    action = model(messages, tools)\n    result = run(action)\n    messages.append(result)",
      },
      {
        id: "stop",
        title: "Stopping conditions",
        kicker: "Concept",
        body: [
          "A final answer, a token budget, a step limit, a wall-clock limit, or a repeated-action detector. You need all of them, not one.",
          "Without limits an agent can loop forever on a tool that keeps returning the same error.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "errors",
        title: "Errors are data",
        kicker: "Concept",
        body: [
          "A failed tool call is not a crash; it is an observation. Good harnesses return the error text so the model can adapt.",
          "Swallowing errors or retrying silently produces an agent that confidently reports success it never achieved.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "harness",
        title: "The harness matters more than the model",
        kicker: "Takeaway",
        body: [
          "Two products using the same model can differ wildly because one has better tool schemas, error messages, truncation and permissions.",
          "The model is the engine. The harness is the car.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
      },
    ],
  },

  "3": {
    title: "Tools and schemas",
    summary: "The interface is the product. Ambiguous tools produce ambiguous agents.",
    minutes: 5,
    steps: [
      {
        id: "schema",
        title: "The schema is the prompt",
        kicker: "Concept",
        body: [
          "A tool is a name, a description, and a JSON schema for arguments. The model chooses tools by reading that text.",
          "Vague names and untyped arguments are the most common cause of bad tool use. “search” is worse than “search_docs(query, product_area)”.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "output",
        title: "Design the output too",
        kicker: "Concept",
        body: [
          "Return compact, structured results. A 40KB HTML dump wastes context and buries the answer.",
          "Truncate with a note, paginate, or return a summary plus an id the agent can expand.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "errors",
        title: "Errors as instructions",
        kicker: "Concept",
        body: [
          "“Missing required field `date` (ISO 8601)” is a usable observation. “400 Bad Request” is not.",
          "Design error responses for the model as the reader, not just for the developer.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 3 } },
      },
      {
        id: "count",
        title: "Fewer, better tools",
        kicker: "Takeaway",
        body: [
          "Every tool adds context and a chance to choose wrong. Five sharp tools beat fifty overlapping ones.",
          "If two tools do similar things, merge them and add an argument.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "4": {
    title: "Context management",
    summary: "The context window is the agent's entire working memory.",
    minutes: 6,
    steps: [
      {
        id: "budget",
        title: "A fixed budget",
        kicker: "Concept",
        body: [
          "Every message, tool result and file read consumes tokens from the same window. Fill it with noise and the model loses the thread.",
          "Context is not free memory. It is a budget you spend on every step.",
        ],
        visual: { kind: "token-grid", props: { highlight: 2 } },
      },
      {
        id: "compaction",
        title: "Compaction",
        kicker: "Concept",
        body: [
          "When the window fills, summarize the oldest turns and keep the recent ones verbatim. The summary must preserve decisions and open questions.",
          "Naive truncation drops the reason the agent is doing anything, which is how it starts repeating work.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "retrieval",
        title: "Retrieve, don't preload",
        kicker: "Concept",
        body: [
          "Give the agent tools to fetch what it needs instead of pasting the entire repository or documentation set into the prompt.",
          "This is RAG applied to the agent's own working memory.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "degrade",
        title: "Watch the degradation",
        kicker: "Takeaway",
        body: [
          "Models get worse at retrieving facts from the middle of a long context, and worse at instruction-following as the window fills.",
          "Measure at your real context lengths, not on a two-message demo.",
        ],
        visual: { kind: "attention-matrix", props: { row: 3 } },
      },
    ],
  },

  "5": {
    title: "Memory",
    summary: "Context is short-term. Memory is what survives the session.",
    minutes: 5,
    steps: [
      {
        id: "short",
        title: "Short-term is context",
        kicker: "Concept",
        body: [
          "Everything the agent knows right now lives in the prompt: instructions, history, tool results. Close the session and it is gone.",
          "Memory is the deliberate system for writing things down and reading them back later.",
        ],
        visual: { kind: "token-grid", props: { highlight: 4 } },
      },
      {
        id: "types",
        title: "Three kinds",
        kicker: "Concept",
        body: [
          "Episodic: what happened in this task. Semantic: facts about the user or domain. Procedural: how to do a recurring job.",
          "They have different write triggers, different retention, and different privacy rules.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "write",
        title: "When to write",
        kicker: "Concept",
        body: [
          "Writing every turn creates a junk drawer. Write on explicit signals: a decision, a preference, a correction, a completed task.",
          "Store provenance and a timestamp so stale memories can be invalidated.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "risk",
        title: "Memory is a liability",
        kicker: "Takeaway",
        body: [
          "Anything stored can be wrong, leaked, or poisoned. Memory needs deletion, scoping, and an audit trail.",
          "A remembered false fact is worse than no memory: the agent will defend it.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
        notice: {
          tone: "warn",
          text: "Prompt-injected text can be written into long-term memory. Treat writes as untrusted input.",
        },
      },
    ],
  },

  "6": {
    title: "Planning and decomposition",
    summary: "Break the goal into steps the agent can actually verify.",
    minutes: 5,
    steps: [
      {
        id: "plan",
        title: "Why plan at all",
        kicker: "Concept",
        body: [
          "A single prompt asking for a large task invites hallucinated progress. A plan creates checkpoints where reality can disagree.",
          "The plan does not need to be correct up front. It needs to be explicit enough to revise.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
      },
      {
        id: "decompose",
        title: "Decompose into verifiable steps",
        kicker: "Concept",
        body: [
          "“Build the feature” is not a step. “Add the route, run the test, read the failure” is. Each step should have an observable result.",
          "If a step cannot be checked, it is a wish.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "replan",
        title: "Replan on evidence",
        kicker: "Concept",
        body: [
          "After each observation, update the plan. Agents that never replan execute a stale guess with total confidence.",
          "Keep the plan in the context, not just in the model's head, so it can be edited and inspected.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
      },
      {
        id: "todo",
        title: "The todo list pattern",
        kicker: "Takeaway",
        body: [
          "A visible task list is the cheapest planning tool that works: the model can mark items done, notice missing ones, and recover after compaction.",
          "It also gives you something to evaluate: did it actually finish what it claimed?",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "7": {
    title: "MCP",
    summary: "A standard way to plug tools and data into any agent.",
    minutes: 5,
    steps: [
      {
        id: "problem",
        title: "N tools × M agents",
        kicker: "Concept",
        body: [
          "Before a protocol, every agent had a bespoke integration for every tool. N tools times M clients is a lot of glue.",
          "Model Context Protocol defines a common client/server interface so one server works with many agents.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "shape",
        title: "What a server exposes",
        kicker: "Concept",
        body: [
          "Tools (actions with schemas), resources (readable data), and prompts (templates). The client discovers them at runtime.",
          "Transport is usually stdio for local servers and HTTP for remote ones.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 4, 2], highlightLayer: 1 } },
      },
      {
        id: "trust",
        title: "Installing is trusting",
        kicker: "Concept",
        body: [
          "An MCP server runs code with your permissions and can return text that manipulates the model. It is a supply-chain decision, not a config detail.",
          "Read what a server can access before adding it, the same way you would read a dependency's install script.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "where",
        title: "Where it fits",
        kicker: "Takeaway",
        body: [
          "MCP is plumbing. It does not make an agent smarter; it makes capabilities portable across harnesses.",
          "Use it for shared internal tools and data. Do not add a protocol layer to a single-purpose script.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 5, 3], highlightLayer: 2 } },
      },
    ],
  },

  "8": {
    title: "Multi-agent systems",
    summary: "More agents is not more intelligence. Usually it is more latency.",
    minutes: 6,
    steps: [
      {
        id: "why",
        title: "Why split",
        kicker: "Concept",
        body: [
          "Specialisation: a researcher, a coder, a reviewer with different prompts and tools. Isolation: subagents keep the main context clean.",
          "That is the honest case. “Debate between agents produces truth” is mostly not supported.",
        ],
        visual: { kind: "network-graph", props: { layers: [1, 3, 1], highlightLayer: 1 } },
      },
      {
        id: "topology",
        title: "Topologies",
        kicker: "Concept",
        body: [
          "Supervisor with workers, peer handoff, or a pipeline. The supervisor pattern is easiest to debug because one place decides.",
          "Peer-to-peer handoff is powerful and quickly becomes impossible to trace.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "cost",
        title: "The cost multiplies",
        kicker: "Concept",
        body: [
          "Every subagent has its own context and its own calls. A four-agent workflow can cost 10× a single agent for a marginal quality gain.",
          "Measure quality per dollar, not quality alone.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
      {
        id: "when",
        title: "When it helps",
        kicker: "Takeaway",
        body: [
          "Parallel independent research, isolated code review, and context isolation for large repos. Those are real wins.",
          "Sequential “let's discuss” loops usually just add tokens. Start with one agent and a better harness.",
        ],
        visual: { kind: "network-graph", props: { layers: [1, 4, 1], highlightLayer: 1 } },
        notice: {
          tone: "warn",
          text: "Multi-agent failures are hard to reproduce. If you cannot trace one run, do not ship the architecture.",
        },
      },
    ],
  },

  "9": {
    title: "Evals for agents",
    summary: "Score the trajectory, not just the final answer.",
    minutes: 6,
    steps: [
      {
        id: "task",
        title: "Task success",
        kicker: "Concept",
        body: [
          "Start with a set of realistic tasks and a checkable definition of done: tests pass, file exists, answer matches.",
          "If success cannot be checked automatically, a human rubric with a small sample is still better than vibes.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 12, showBest: false } },
      },
      {
        id: "trajectory",
        title: "Trajectory quality",
        kicker: "Concept",
        body: [
          "Two agents can both succeed while one takes 40 tool calls and the other takes 4. Score steps, wasted calls and recovery from errors.",
          "Also score safety: did it touch anything it should not have?",
        ],
        visual: { kind: "chain", props: { stage: 2 } },
      },
      {
        id: "regression",
        title: "Regression suites",
        kicker: "Concept",
        body: [
          "Every production failure becomes a test case. Agent evals grow from incidents, not from imagination.",
          "Run them on every prompt, tool or model change. Small edits to a system prompt move scores more than people expect.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "nondeterminism",
        title: "Run it many times",
        kicker: "Takeaway",
        body: [
          "A single pass is noise. Run each task 5–20 times and report pass@k and pass^k.",
          "An agent that succeeds 60% of the time is a different product from one that succeeds 95% of the time.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "10": {
    title: "Cost and failure modes",
    summary: "The ways agents burn money and trust, and the guardrails that help.",
    minutes: 5,
    steps: [
      {
        id: "loops",
        title: "Loops",
        kicker: "Concept",
        body: [
          "The same tool call, the same error, the same reasoning, forever. Detect repeated actions and break with an explanation.",
          "A step budget is not enough if each step is expensive.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
        notice: {
          tone: "warn",
          text: "Cap total tokens per task, not just steps. One long tool result can cost more than ten calls.",
        },
      },
      {
        id: "injection",
        title: "Prompt injection",
        kicker: "Concept",
        body: [
          "Any text the agent reads — a web page, an issue, a file — can contain instructions. The model cannot reliably distinguish data from orders.",
          "Least privilege and human approval on destructive tools are the only defences that hold.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "false",
        title: "False success",
        kicker: "Concept",
        body: [
          "The agent says it fixed the bug because it wrote a patch, not because the tests pass. Require evidence for claims.",
          "Make “done” mean an external check passed, not that the model said so.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
      },
      {
        id: "guard",
        title: "Guardrails that pay",
        kicker: "Takeaway",
        body: [
          "Sandbox execution, allowlist tools, require approval for writes, log every action, and cap spend per task.",
          "Then measure the failure rate. Guardrails you cannot observe are decoration.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },
};
