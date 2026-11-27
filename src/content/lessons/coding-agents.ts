import type { LessonContent } from "../types";

/** Track 09 — Coding agents. Four steps per lesson. */
export const codingAgentLessons: Record<string, LessonContent> = {
  "1": {
    title: "What a coding agent sees",
    summary: "No editor, no IDE, no cursor. Just text and a set of tools.",
    minutes: 5,
    steps: [
      {
        id: "text",
        title: "The model sees text",
        kicker: "Concept",
        body: [
          "A coding agent has no visual editor. It sees the conversation, file contents it has read, command output, and tool definitions — all as tokens.",
          "Everything you take for granted in an IDE must be either in the context or fetched with a tool.",
        ],
        visual: { kind: "token-grid", props: { highlight: 3 } },
      },
      {
        id: "tools",
        title: "The toolset",
        kicker: "Concept",
        body: [
          "Read, write, edit, search, run a command, list files. That is enough to do real work, and every extra tool is another way to fail.",
          "A bash tool is the most powerful and the most dangerous: it can do anything the user can.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 1 } },
      },
      {
        id: "blind",
        title: "What it cannot see",
        kicker: "Concept",
        body: [
          "It cannot see your screen, your debugger, or the error you saw three minutes ago unless you paste it. It does not know the file you are thinking about.",
          "It also does not remember the last session unless something wrote it down.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "consequence",
        title: "The consequence",
        kicker: "Takeaway",
        body: [
          "Give it a map: how to run tests, where the entry points are, what “done” means. Every fact you repeat is a fact that should be in a file.",
          "The best coding agents are boring to watch. They read, change one thing, run the test, and repeat.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
    ],
  },

  "2": {
    title: "CLAUDE.md and repo context",
    summary: "The project file that saves you from repeating yourself every session.",
    minutes: 5,
    steps: [
      {
        id: "file",
        title: "A file at the root",
        kicker: "Concept",
        body: [
          "CLAUDE.md (or AGENTS.md, or .cursorrules) is loaded automatically. It is the cheapest way to give an agent standing context.",
          "Keep it short and factual. A 2,000-line file gets skimmed exactly like a 2,000-line README.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 0 } },
      },
      {
        id: "contents",
        title: "What belongs in it",
        kicker: "Concept",
        body: [
          "How to install, build, test and lint. Where the entry points are. Conventions that are not obvious from the code. Known traps.",
          "Commands with exact flags are worth more than architectural prose. The agent can read code; it cannot guess your Makefile target.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
        pseudocode: "## Commands\n- test: pnpm test -- --run\n- lint: pnpm lint --fix",
      },
      {
        id: "memory",
        title: "Learned context",
        kicker: "Concept",
        body: [
          "Some agents append notes as they learn — a correction, a dead end, a command that works. That file becomes the project's memory.",
          "Review it. An agent that writes down a wrong assumption will follow it forever.",
        ],
        visual: { kind: "agent-loop", props: { stage: 2 } },
      },
      {
        id: "scope",
        title: "Per-directory context",
        kicker: "Takeaway",
        body: [
          "Root file for the whole repo, nested files for packages with different conventions. The agent gets the nearest applicable rules.",
          "If a rule matters, write it down. If it does not, delete it. Stale instructions are worse than none.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 2 } },
      },
    ],
  },

  "3": {
    title: "The edit-test loop",
    summary: "Read, change, run, read the failure. Repeat until green.",
    minutes: 6,
    steps: [
      {
        id: "read",
        title: "Read before writing",
        kicker: "Concept",
        body: [
          "The agent searches for the relevant symbols, reads the files, and forms a hypothesis. Skipping this step produces plausible code in the wrong place.",
          "A good harness makes reading cheap and writing deliberate.",
        ],
        visual: { kind: "agent-loop", props: { stage: 0 } },
      },
      {
        id: "edit",
        title: "Small, reversible edits",
        kicker: "Concept",
        body: [
          "One logical change at a time, then a test. Large rewrites remove the signal you need to know what broke.",
          "Version control is the undo button. Commit before the agent starts, not after it finishes.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "test",
        title: "Run the test",
        kicker: "Concept",
        body: [
          "The agent runs the narrowest relevant test, reads the output, and fixes the cause. If there is no test, it writes one first.",
          "“It should work” is not evidence. A passing command is.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 18, showBest: true } },
        notice: {
          tone: "tip",
          text: "Give the agent one command that runs the whole check suite. Ambiguous test commands produce wasted loops.",
        },
      },
      {
        id: "stop",
        title: "Know when to stop",
        kicker: "Takeaway",
        body: [
          "Three failed attempts at the same error means the model of the problem is wrong. Stop, read the code, change the approach.",
          "Agents rarely do this on their own. The harness or the human has to.",
        ],
        visual: { kind: "agent-loop", props: { stage: 3, showDerivatives: true } },
      },
    ],
  },

  "4": {
    title: "Subagents",
    summary: "Child agents with their own context, reporting back a summary.",
    minutes: 5,
    steps: [
      {
        id: "why",
        title: "Why split",
        kicker: "Concept",
        body: [
          "A subagent gets a task, its own tools and a fresh context window. It can read 40 files without polluting the main conversation.",
          "The parent gets a compact result instead of a transcript. Context isolation is the main benefit, not parallelism.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "task",
        title: "Writing the brief",
        kicker: "Concept",
        body: [
          "The subagent knows nothing except what you tell it. Include the goal, the files, the constraints, and what to return.",
          "A vague brief produces a confident summary of the wrong work.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 1 } },
      },
      {
        id: "return",
        title: "The return value",
        kicker: "Concept",
        body: [
          "Ask for findings, file paths and a short summary — not a full rewrite. The parent decides what to do with it.",
          "Subagents that return 5,000 tokens defeat the purpose.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "when",
        title: "When they help",
        kicker: "Takeaway",
        body: [
          "Codebase exploration, isolated review, and research that would otherwise flood the context. That is the real use case.",
          "Do not use them for simple edits: the handoff costs more than the task.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
    ],
  },

  "5": {
    title: "Hooks",
    summary: "Deterministic scripts around a stochastic loop.",
    minutes: 5,
    steps: [
      {
        id: "what",
        title: "Determinism at the edges",
        kicker: "Concept",
        body: [
          "Hooks run a command before or after an agent action: before a tool call, after an edit, when a session starts.",
          "The model decides what to do; the hook decides what is allowed and what happens next. That split is the point.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 1 } },
      },
      {
        id: "uses",
        title: "What to hook",
        kicker: "Concept",
        body: [
          "Format on write. Run the linter on the changed files. Block edits outside src/. Log every command. Inject the current branch.",
          "If you find yourself asking the model to “remember to run prettier”, that is a hook.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "safety",
        title: "Hooks as guardrails",
        kicker: "Concept",
        body: [
          "A pre-tool hook can reject `rm -rf`, `git push --force`, or writes to `.env`. It runs outside the model's judgement.",
          "Still not a sandbox: a determined agent can call something else. Hooks are a seatbelt, not a cage.",
        ],
        visual: { kind: "agent-loop", props: { stage: 2 } },
      },
      {
        id: "limit",
        title: "Keep them fast",
        kicker: "Takeaway",
        body: [
          "A hook runs on every relevant action. A 30-second check makes the agent unusable.",
          "Run the full suite in CI, the fast subset in the hook.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 2 } },
      },
    ],
  },

  "6": {
    title: "Skills and commands",
    summary: "Teach the agent a workflow once, invoke it by name forever.",
    minutes: 5,
    steps: [
      {
        id: "command",
        title: "Slash commands",
        kicker: "Concept",
        body: [
          "A command is a saved prompt with arguments: /review, /test, /release. It removes the ritual of retyping instructions.",
          "Good commands encode a procedure, not a wish. “Run the tests, summarise failures, fix the first one” beats “make it pass”.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 0 } },
      },
      {
        id: "skill",
        title: "Skills",
        kicker: "Concept",
        body: [
          "A skill is a folder with instructions the agent can load when a task matches. It keeps the main context small until the knowledge is needed.",
          "That progressive disclosure is why skills scale better than one giant system prompt.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "write",
        title: "Writing a good one",
        kicker: "Concept",
        body: [
          "State when to use it, what the steps are, what “done” looks like, and the traps. Include a worked example of the output.",
          "Test it on a fresh session with no other context. If it only works because you were there, it is not a skill.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "sprawl",
        title: "Avoid the junk drawer",
        kicker: "Takeaway",
        body: [
          "Fifty stale commands are worse than five good ones: the model picks the wrong one and you cannot tell why.",
          "Delete aggressively. A skill that no longer reflects the repo is a trap.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 4 } },
      },
    ],
  },

  "7": {
    title: "Permissions and sandboxing",
    summary: "The agent runs with your credentials. Treat it that way.",
    minutes: 6,
    steps: [
      {
        id: "risk",
        title: "The blast radius",
        kicker: "Concept",
        body: [
          "A coding agent can read your SSH keys, push to main, delete files, or post your source to an API. It has whatever access you grant.",
          "Prompt injection through a dependency README or an issue comment is enough to redirect it.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 2 } },
        notice: {
          tone: "warn",
          text: "Any text the agent reads is a potential instruction. Files, web pages and command output are untrusted input.",
        },
      },
      {
        id: "approvals",
        title: "Approval gates",
        kicker: "Concept",
        body: [
          "Allow reads freely, ask before writes, require explicit approval for destructive commands and network access.",
          "A good default is: no network, no secrets, no force-push, no access outside the project.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "sandbox",
        title: "Sandboxing",
        kicker: "Concept",
        body: [
          "Run the agent in a container or VM with a copy of the repo, a scoped token, and no host mounts. Snapshots make damage reversible.",
          "This is also what makes parallel agents safe: each gets its own environment.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "secrets",
        title: "Secrets",
        kicker: "Takeaway",
        body: [
          "Never put production keys in the environment an agent can read. Use short-lived, scoped tokens.",
          "Rotate anything that was ever in reach. The log may not tell you what happened.",
        ],
        visual: { kind: "agent-loop", props: { highlight: 1 } },
      },
    ],
  },

  "8": {
    title: "Review loops and CI",
    summary: "Make the agent prove it, then let a fresh agent try to break it.",
    minutes: 5,
    steps: [
      {
        id: "ci",
        title: "CI is the referee",
        kicker: "Concept",
        body: [
          "The agent's opinion about whether the code works is irrelevant. The pipeline's is not.",
          "Run type-check, tests, lint and build before a human looks at the diff.",
        ],
        visual: { kind: "gate-diagram", props: { pass: true } },
      },
      {
        id: "review",
        title: "A second agent reviews",
        kicker: "Concept",
        body: [
          "A fresh agent with no investment in the original solution is a decent reviewer. Give it the diff and the requirements, not the reasoning.",
          "Ask for concrete failure cases, not “looks good”. Reviewers that can only approve are decoration.",
        ],
        visual: { kind: "agent-loop", props: { stage: 2 } },
      },
      {
        id: "human",
        title: "What humans keep",
        kicker: "Concept",
        body: [
          "Design decisions, data model changes, anything touching money, auth or privacy. And the final read of the diff.",
          "Reviewing generated code is still reviewing code. Being fast to produce is not being safe to merge.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
      {
        id: "size",
        title: "Keep diffs small",
        kicker: "Takeaway",
        body: [
          "A 2,000-line agent diff does not get reviewed; it gets rubber-stamped. Split the work.",
          "Small commits also make it obvious when the agent went off-task.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "9": {
    title: "Running agents in parallel",
    summary: "Worktrees, isolation, and the merge problem.",
    minutes: 5,
    steps: [
      {
        id: "isolation",
        title: "Isolation first",
        kicker: "Concept",
        body: [
          "Two agents editing the same working tree will overwrite each other. Use git worktrees or separate containers per task.",
          "Each agent needs its own branch, its own install, and its own test database.",
        ],
        visual: { kind: "agent-loop", props: { stage: 1 } },
      },
      {
        id: "tasks",
        title: "Split by file ownership",
        kicker: "Concept",
        body: [
          "Parallel work is safe when the tasks touch disjoint files. “Add tests for module A” and “refactor module B” can run together.",
          "Two agents refactoring the same core file is a merge conflict generator.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "merge",
        title: "The merge is the hard part",
        kicker: "Concept",
        body: [
          "Even with disjoint files, changes can be semantically incompatible. One integration branch and a full test run after merging is mandatory.",
          "Review each diff before merging, not after.",
        ],
        visual: { kind: "agent-loop", props: { stage: 3 } },
      },
      {
        id: "throughput",
        title: "The real limit",
        kicker: "Takeaway",
        body: [
          "Parallel agents multiply generation but not review capacity. At some point you are the bottleneck, not the model.",
          "Measure merged-and-verified work per day, not tokens per hour.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },
};
