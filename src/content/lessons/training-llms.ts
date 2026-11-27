import type { LessonContent } from "../types";

/** Track 05 — Training LLMs. Four steps per lesson. */
export const trainingLessons: Record<string, LessonContent> = {
  "1": {
    title: "Next-token prediction",
    summary: "One objective, applied to every position in every document on the internet.",
    minutes: 5,
    steps: [
      {
        id: "objective",
        title: "One token ahead",
        kicker: "Concept",
        body: [
          "The model sees a prefix and outputs a distribution over the next token. Training asks: how much probability did you give the token that actually came next?",
          "That is the whole pretraining objective. No labels, no human annotation — the text labels itself by being shifted one position.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
      },
      {
        id: "shift",
        title: "Shift by one",
        kicker: "Concept",
        body: [
          "Take a document, predict token 2 from token 1, token 3 from tokens 1–2, and so on. One document yields thousands of training examples.",
          "The causal mask makes this parallel: all positions are scored in a single forward pass.",
        ],
        visual: { kind: "token-grid", props: { highlight: 1 } },
        pseudocode: "logits = model(tokens[:, :-1])\nloss = cross_entropy(logits, tokens[:, 1:])",
      },
      {
        id: "sequence",
        title: "Loss over a sequence",
        kicker: "Concept",
        body: [
          "The loss is the average cross-entropy over all predicted positions in the batch. Reported loss is per token, usually in nats.",
          "A loss of 2.0 means the model is, on average, about e² ≈ 7.4× less likely than perfect on the true token. Lower is better; zero is impossible on real text.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 2, showValues: true } },
      },
      {
        id: "emergent",
        title: "Why this is enough",
        kicker: "Takeaway",
        body: [
          "To predict the next token well you must model grammar, facts, style, reasoning patterns and something like intent. All of it is instrumental to the objective.",
          "That is the strange bargain of LLMs: a trivial task, done at enough scale, produces general competence.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
      },
    ],
  },

  "2": {
    title: "The pretraining objective and data",
    summary: "Trillions of tokens, one loss, and the filtering that decides what the model becomes.",
    minutes: 6,
    steps: [
      {
        id: "raw",
        title: "Raw text in",
        kicker: "Concept",
        body: [
          "Pretraining data is web pages, code, books, papers, forums and anything else legally and practically collectable. Quality varies enormously.",
          "The model has no separate notion of “good data”. Whatever is in the corpus becomes its prior — including the rubbish.",
        ],
        visual: { kind: "token-grid", props: { tokens: ["raw", "web", "text", "→", "tokens"], highlight: 0 } },
      },
      {
        id: "scale",
        title: "How much text",
        kicker: "Concept",
        body: [
          "Modern runs use 10–20 trillion tokens. A token is roughly ¾ of a word, so that is on the order of 10¹³ words — far more than a person reads in a lifetime.",
          "Data is now the binding constraint more often than architecture. Good tokens are the scarce resource.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "loss",
        title: "The only signal",
        kicker: "Concept",
        body: [
          "Every gradient comes from next-token cross-entropy. There is no reward model, no human label, no curriculum signal at this stage.",
          "If a capability is useful for predicting text, it gets learned. If it is not, it does not — which is why some skills need post-training.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 4 } },
      },
      {
        id: "learns",
        title: "What it learns",
        kicker: "Takeaway",
        body: [
          "Syntax early, then facts, then style, then multi-step patterns. Loss falls smoothly and capabilities appear unevenly.",
          "Pretraining produces a very good text continuer. It does not produce an assistant — that is the next stage.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
      },
    ],
  },

  "3": {
    title: "Scaling laws",
    summary: "Loss is predictable from parameters, data and compute — until it isn't.",
    minutes: 6,
    steps: [
      {
        id: "predictable",
        title: "Predictable loss",
        kicker: "Concept",
        body: [
          "Plot loss against compute on log-log axes and you get a straight line. The relationship holds across many orders of magnitude.",
          "That is why labs can justify billion-dollar training runs before running them: the curve tells them roughly what they will get.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 1 } },
      },
      {
        id: "chinchilla",
        title: "The Chinchilla correction",
        kicker: "Concept",
        body: [
          "Early models were too big for their data. The Chinchilla result suggested roughly 20 tokens per parameter for compute-optimal training.",
          "Most deployed models are deliberately trained past that point: smaller models with more data are cheaper to serve, even if training costs more.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "budget",
        title: "Split the budget",
        kicker: "Concept",
        body: [
          "Given a fixed compute budget, you choose parameters, tokens and batch size. Different allocations land on different points of the same curve.",
          "Inference cost changes the optimum: a model you will serve a billion times should be smaller than a compute-optimal one.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 0 } },
      },
      {
        id: "limits",
        title: "Where it breaks",
        kicker: "Takeaway",
        body: [
          "Scaling laws predict average loss, not specific capabilities. They also say nothing about data quality or post-training.",
          "And they are empirical fits, not physics. Treat them as a planning tool with error bars, not a guarantee.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
        notice: {
          tone: "warn",
          text: "“Just scale it” stopped being sufficient around the point where high-quality tokens ran out.",
        },
      },
    ],
  },

  "4": {
    title: "Data pipelines and deduplication",
    summary: "The unglamorous work that decides whether a run is worth the GPUs.",
    minutes: 6,
    steps: [
      {
        id: "collect",
        title: "Collect",
        kicker: "Concept",
        body: [
          "Crawl, license, purchase, or generate. Each source has a different quality profile and a different legal exposure.",
          "The mix matters as much as the volume: code improves reasoning, books improve prose, forums add conversational style.",
        ],
        visual: { kind: "training-stages", props: { highlight: 0 } },
      },
      {
        id: "filter",
        title: "Filter",
        kicker: "Concept",
        body: [
          "Drop boilerplate, nav bars, spam, machine-generated sludge, and text that fails a language or quality classifier.",
          "Aggressive filtering improves loss but can remove dialects and domains. Every filter is a decision about who the model will work for.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
      },
      {
        id: "dedup",
        title: "Deduplicate",
        kicker: "Concept",
        body: [
          "Duplicate documents get memorised rather than learned. MinHash and suffix arrays find near-duplicates at trillion-token scale.",
          "Dedup reduces memorisation of private data and improves the effective diversity of each epoch.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, duplicate: true } },
      },
      {
        id: "mix",
        title: "Mix and curriculum",
        kicker: "Takeaway",
        body: [
          "The final mixture is tuned by ablation: train small models on candidate mixes and watch loss per domain.",
          "Data work is most of pretraining. The architecture is the easy part now.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "5": {
    title: "Supervised fine-tuning",
    summary: "Turning a text continuer into something that answers.",
    minutes: 5,
    steps: [
      {
        id: "pairs",
        title: "Instruction pairs",
        kicker: "Concept",
        body: [
          "SFT trains on prompt–response pairs written or curated by humans. The model learns the format of being helpful, not new facts.",
          "Quality beats quantity by a wide margin. A few thousand excellent examples outperform a million scraped ones.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "mask",
        title: "Mask the prompt",
        kicker: "Concept",
        body: [
          "Loss is computed only on the response tokens. You are teaching the model what to say, not how to repeat the question.",
          "The prompt tokens are still context; they are just not targets.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
      },
      {
        id: "imitates",
        title: "It imitates",
        kicker: "Concept",
        body: [
          "SFT is behavioural cloning. The model becomes good at sounding like the dataset, including its hedging, verbosity and mistakes.",
          "It cannot exceed the ceiling of its demonstrators. That is why preference optimisation comes next.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
        pseudocode: "loss = cross_entropy(model(prompt + response), response)",
      },
      {
        id: "limits",
        title: "What SFT cannot fix",
        kicker: "Takeaway",
        body: [
          "SFT teaches format and style quickly. It is a poor tool for reasoning quality, truthfulness, or knowing when to refuse.",
          "Those need preference data, verification, or better base capabilities — not more imitation.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: true } },
      },
    ],
  },

  "6": {
    title: "RLHF and reward models",
    summary: "Optimise a learned guess at what people prefer.",
    minutes: 6,
    steps: [
      {
        id: "reward",
        title: "A reward model",
        kicker: "Concept",
        body: [
          "Humans rank pairs of responses. A reward model is trained to score responses consistently with those rankings.",
          "It is a compressed, differentiable approximation of human judgement — and it inherits every bias in the comparisons.",
        ],
        visual: { kind: "training-stages", props: { stage: 1 } },
      },
      {
        id: "policy",
        title: "The policy",
        kicker: "Concept",
        body: [
          "The LLM is the policy. It generates a response, the reward model scores it, and the score becomes a training signal.",
          "Because sampling is discrete, the usual trick is policy gradients: increase the probability of responses that scored well.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 0, showValues: true } },
      },
      {
        id: "ppo",
        title: "PPO and the leash",
        kicker: "Concept",
        body: [
          "Pure reward maximisation collapses into reward hacking: bizarre outputs that score well. A KL penalty keeps the policy close to the SFT model.",
          "PPO clips the update size, which is another leash. Stable RLHF is mostly the art of not letting any of these leashes go slack.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 16, showBest: false } },
      },
      {
        id: "fragile",
        title: "Why it is fragile",
        kicker: "Takeaway",
        body: [
          "Four models in memory, sensitive hyperparameters, and a reward model that can be gamed. It works, but it is expensive and twitchy.",
          "That fragility is exactly why DPO became popular.",
        ],
        visual: { kind: "training-stages", props: { highlight: 2 } },
      },
    ],
  },

  "7": {
    title: "DPO and preference pairs",
    summary: "Skip the reward model and optimise preferences directly.",
    minutes: 5,
    steps: [
      {
        id: "pairs",
        title: "Chosen vs rejected",
        kicker: "Concept",
        body: [
          "Start with a prompt and two responses: one preferred, one rejected. No scalar score, just a comparison.",
          "Collecting comparisons is easier and more reliable than asking humans for absolute ratings.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "direct",
        title: "No reward model",
        kicker: "Concept",
        body: [
          "DPO rewrites the RLHF objective so the optimal policy can be expressed in closed form. The reward model disappears; the preference pairs train the policy directly.",
          "In practice it is a classification loss on the log-probability ratio between the policy and a frozen reference model.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
        pseudocode: "loss = -log sigmoid(β * [(logπ(y_w) - logπ_ref(y_w)) - (logπ(y_l) - logπ_ref(y_l))])",
      },
      {
        id: "objective",
        title: "The knob",
        kicker: "Concept",
        body: [
          "β controls how far the policy is allowed to drift from the reference. Small β: timid. Large β: more aggressive optimisation, more reward hacking.",
          "The reference model is the leash, exactly as the KL penalty was in PPO.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 2, showValues: true } },
      },
      {
        id: "tradeoffs",
        title: "Trade-offs",
        kicker: "Takeaway",
        body: [
          "DPO is simpler and cheaper, but it is offline: it only learns from pairs it was given. It cannot explore for better responses.",
          "For most teams that is a fine trade. For frontier reasoning, online RL is returning for a reason.",
        ],
        visual: { kind: "training-stages", props: { stage: 3 } },
      },
    ],
  },

  "8": {
    title: "Reasoning models and RLVR",
    summary: "Learning to think by being rewarded for correct answers.",
    minutes: 6,
    steps: [
      {
        id: "verifiable",
        title: "Verifiable rewards",
        kicker: "Concept",
        body: [
          "For maths and code, correctness is checkable: the answer matches, the tests pass. No reward model and no human in the loop.",
          "That removes the thing that made RLHF fragile — a learned proxy that can be gamed.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
      },
      {
        id: "chains",
        title: "Long chains of thought",
        kicker: "Concept",
        body: [
          "The model is trained to produce a long reasoning trace before the answer, and reward depends only on the final result.",
          "Emergent behaviour: it learns to verify, backtrack and decompose, because those actions lead to more correct answers.",
        ],
        visual: { kind: "training-stages", props: { stage: 2, showDerivatives: true } },
      },
      {
        id: "grpo",
        title: "GRPO",
        kicker: "Concept",
        body: [
          "Instead of a value network, sample several answers per prompt and use the group's average reward as the baseline. Cheaper, and it works.",
          "DeepSeek popularised this recipe. The important part is not the acronym; it is the verifiable signal.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 28, showBest: false } },
      },
      {
        id: "limits",
        title: "What it fixes, what it doesn't",
        kicker: "Takeaway",
        body: [
          "RLVR sharpens skills the model already has. It does not add knowledge the base model never saw.",
          "And it only works where a checker exists. Open-ended writing still needs preference data or human judgement.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2, showValues: true } },
      },
    ],
  },

  "9": {
    title: "Evaluating a model",
    summary: "Benchmarks, contamination, and the eval you actually need.",
    minutes: 6,
    steps: [
      {
        id: "benchmarks",
        title: "Benchmarks",
        kicker: "Concept",
        body: [
          "MMLU, GPQA, HumanEval, MATH, SWE-bench: each is a fixed set of tasks with a scoring rule. They are useful for coarse comparison.",
          "They are also public, which means they end up in training data. A high score can mean capability or memorisation.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "contamination",
        title: "Contamination",
        kicker: "Concept",
        body: [
          "If the test questions appeared in pretraining, the score measures recall. Labs check with n-gram overlap and held-out variants, but it is hard to prove a negative.",
          "Treat a suspiciously large jump on a public benchmark as a question, not a result.",
        ],
        visual: { kind: "training-stages", props: { highlight: 2 } },
      },
      {
        id: "human",
        title: "Human and pairwise evals",
        kicker: "Concept",
        body: [
          "Pairwise preference on real prompts is closer to what users care about. It is also noisy, expensive, and sensitive to presentation order.",
          "Arena-style Elo scores are useful for vibes, not for your specific application.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "own",
        title: "Build your own",
        kicker: "Takeaway",
        body: [
          "Write 50–200 examples from your actual product, with a scoring rubric and a pass bar. Run every candidate model against it.",
          "That eval will predict your users' experience better than any public leaderboard. It is also the only one you can keep honest.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
        notice: {
          tone: "tip",
          text: "Version your eval set and freeze it. An eval you edit after seeing results is a mood, not a measurement.",
        },
      },
    ],
  },

  "10": {
    title: "Distillation",
    summary: "Compress a large model's behaviour into a smaller one.",
    minutes: 5,
    steps: [
      {
        id: "teacher",
        title: "Teacher and student",
        kicker: "Concept",
        body: [
          "A large teacher generates outputs or full distributions; a small student is trained to match them. The student learns behaviour, not just labels.",
          "It is the standard way to get a cheap model that is 80% as good for 5% of the cost.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 8, 8, 2], highlightLayer: 2 } },
      },
      {
        id: "soft",
        title: "Soft targets",
        kicker: "Concept",
        body: [
          "Hard labels say “this is a cat”. A teacher's distribution says “cat 0.7, dog 0.2, fox 0.1”, which encodes similarity the student can absorb.",
          "Temperature softens the distribution further so the small probabilities are not lost in the noise.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 1, showValues: true } },
      },
      {
        id: "data",
        title: "Synthetic data",
        kicker: "Concept",
        body: [
          "The teacher can generate millions of prompt–response pairs, which the student trains on with SFT or DPO.",
          "This is where most “small model that punches above its weight” stories come from. It is also how model collapse happens if you distill from models trained on your own output.",
        ],
        visual: { kind: "training-stages", props: { highlight: 1 } },
      },
      {
        id: "when",
        title: "When it works",
        kicker: "Takeaway",
        body: [
          "Distillation transfers style and task skill well. It transfers knowledge poorly — the student cannot know more than the teacher showed it.",
          "Best used for narrow, high-volume tasks where a small fast model beats a large slow one on the economics.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },
};
