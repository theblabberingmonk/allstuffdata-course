import type { LessonContent } from "../types";

/** Track 04 — Transformers & LLMs. Four steps per lesson. */
export const transformerLessons: Record<string, LessonContent> = {
  "1": {
    title: "Why sequences are hard",
    summary: "Fixed-size maths meets variable-length language, and recurrence buckles.",
    minutes: 5,
    steps: [
      {
        id: "shapes",
        title: "Fixed shapes",
        kicker: "Concept",
        body: [
          "A matrix multiply needs to know its shapes in advance. Sentences do not have a fixed length, and the same idea can take five words or fifty.",
          "Padding to a maximum length works for short text. It stops working when documents are thousands of tokens and every position needs to see every other.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "rnn",
        title: "Recurrence",
        kicker: "Concept",
        body: [
          "The classic answer is a recurrent network: read one token, update a hidden state, carry it forward. The state is the memory of everything read so far.",
          "It handles any length, but it is inherently sequential. Token 500 cannot be processed until token 499 is done.",
        ],
        visual: { kind: "transformer-block", props: { stage: 0 } },
      },
      {
        id: "bottleneck",
        title: "The bottleneck",
        kicker: "Concept",
        body: [
          "All information about the past must squeeze through one fixed-size vector. Early words get overwritten, and gradients have to travel back through every step.",
          "Long-range dependencies — pronoun resolution, code scope, a fact from page one — degrade exactly where they matter most.",
        ],
        visual: { kind: "transformer-block", props: { stage: 2, showDerivatives: true } },
        notice: {
          tone: "warn",
          text: "Sequential processing also means you cannot use a GPU's parallelism. That is a speed problem and a quality problem at once.",
        },
      },
      {
        id: "attention",
        title: "Attention's promise",
        kicker: "Takeaway",
        body: [
          "Attention lets every position look at every other position directly, in one step. The path between any two tokens is constant, not proportional to distance.",
          "It also computes all positions in parallel. That combination — short paths plus parallel maths — is why transformers replaced recurrence.",
        ],
        visual: { kind: "attention-matrix", props: { row: 3 } },
      },
    ],
  },

  "2": {
    title: "Tokens and embeddings",
    summary: "Text becomes integers, integers become vectors, and position has to be added back.",
    minutes: 5,
    steps: [
      {
        id: "split",
        title: "Split the text",
        kicker: "Concept",
        body: [
          "A tokenizer breaks text into pieces from a fixed vocabulary — common words whole, rare words into fragments. Each piece gets an integer id.",
          "The vocabulary is learned from data. “AllStuffData” might be one token in one model and three in another; nothing about meaning is involved yet.",
        ],
        visual: { kind: "token-grid", props: { highlight: 2 } },
      },
      {
        id: "ids",
        title: "Ids are arbitrary",
        kicker: "Concept",
        body: [
          "Token 4783 is not “more” than token 527. Ids are labels, not quantities. Feeding raw ids into a dot product would be meaningless.",
          "So each id indexes a row in a learned embedding table: a vector of a few thousand numbers that training is free to shape.",
        ],
        visual: { kind: "token-grid", props: { highlight: 3 } },
        pseudocode: "x = embedding_table[token_id]   # 4096 floats",
      },
      {
        id: "vectors",
        title: "Embeddings carry meaning",
        kicker: "Concept",
        body: [
          "After training, similar tokens end up with similar vectors. Directions can encode gender, tense, domain, or syntax.",
          "The model never sees the string. It sees a sequence of vectors, and everything downstream is geometry.",
        ],
        visual: { kind: "token-grid", props: { highlight: 4 } },
      },
      {
        id: "context",
        title: "Position",
        kicker: "Takeaway",
        body: [
          "Attention is order-blind: it sees a set of vectors, not a sequence. Without positional information “dog bites man” and “man bites dog” look identical.",
          "So position is injected too — either added to the embedding or, in modern models, rotated into the queries and keys.",
        ],
        visual: { kind: "token-grid", props: { highlight: 0 } },
        notice: {
          tone: "note",
          text: "The context window is a budget: prompt + output must fit in the model's maximum token count.",
        },
      },
    ],
  },

  "3": {
    title: "Queries, keys, values",
    summary: "The three projections behind every attention head.",
    minutes: 6,
    steps: [
      {
        id: "projections",
        title: "Three projections",
        kicker: "Concept",
        body: [
          "Each token vector is multiplied by three learned matrices to produce a query, a key, and a value. Same input, three different views.",
          "Query: what am I looking for? Key: what do I contain? Value: what do I pass on if chosen?",
        ],
        visual: { kind: "attention-matrix", props: { row: 2 } },
        pseudocode: "q = x @ Wq    k = x @ Wk    v = x @ Wv",
      },
      {
        id: "scores",
        title: "Scores are dot products",
        kicker: "Concept",
        body: [
          "For each token, dot its query with every key. The result is a relevance score: how much this position should attend to that one.",
          "Every cell in the matrix is one query-key pair. This is the dot-product similarity from the maths track, run in parallel.",
        ],
        visual: { kind: "attention-matrix", props: { row: 2, showValues: true } },
      },
      {
        id: "softmax",
        title: "Softmax the row",
        kicker: "Concept",
        body: [
          "Divide by √d to keep the scores from exploding, then softmax each row. Now every query has a proper distribution over keys.",
          "Rows sum to one. A flat row means “I am listening to everything”; a peaked row means “this one token matters”.",
        ],
        visual: { kind: "attention-matrix", props: { row: 4, showValues: true } },
      },
      {
        id: "values",
        title: "Weighted sum of values",
        kicker: "Takeaway",
        body: [
          "The output for a token is the weighted average of all value vectors, using those weights. Information moves between positions without any recurrence.",
          "That is one head. Stack heads, stack blocks, and you have a transformer.",
        ],
        visual: { kind: "attention-matrix", props: { row: 3, showValues: true } },
      },
    ],
  },

  "4": {
    title: "Multi-head attention",
    summary: "Several attention patterns in parallel, then merged.",
    minutes: 5,
    steps: [
      {
        id: "one",
        title: "One head, one pattern",
        kicker: "Concept",
        body: [
          "A single head can learn one kind of relationship: previous token, matching bracket, subject-verb, or something nobody named.",
          "Forcing all of that through one weight matrix means compromises. Different relationships want different geometries.",
        ],
        visual: { kind: "attention-matrix", props: { row: 5 } },
      },
      {
        id: "many",
        title: "Run heads in parallel",
        kicker: "Concept",
        body: [
          "Split the model dimension into, say, 32 heads of 128 dimensions each. Every head does its own Q/K/V projection and its own attention.",
          "Same total compute as one giant head, but 32 separate views of the sequence.",
        ],
        visual: { kind: "attention-matrix", props: { row: 1, mask: false } },
      },
      {
        id: "concat",
        title: "Concat and project",
        kicker: "Concept",
        body: [
          "Concatenate the heads' outputs and multiply by one more matrix to mix them back into the model dimension.",
          "That final projection is where the model decides which heads' opinions to trust.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 1 } },
      },
      {
        id: "cost",
        title: "The cost of heads",
        kicker: "Takeaway",
        body: [
          "More heads means more small matrix multiplies, which are less efficient on a GPU than one big one. That is part of why grouped-query attention exists at inference time.",
          "In modern LLMs the number of key/value heads is often much smaller than the number of query heads — same quality, far less memory.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 2 } },
      },
    ],
  },

  "5": {
    title: "Positional information (RoPE)",
    summary: "How transformers know where a token sits, and why rotation won.",
    minutes: 5,
    steps: [
      {
        id: "blind",
        title: "Attention is order-blind",
        kicker: "Concept",
        body: [
          "The attention operation is permutation-invariant: shuffle the tokens and the maths changes but the mechanism does not notice position.",
          "So position must be encoded in the vectors themselves. Early models added a fixed sinusoid; modern ones rotate.",
        ],
        visual: { kind: "token-grid", props: { highlight: 5 } },
      },
      {
        id: "positions",
        title: "Positions as vectors",
        kicker: "Concept",
        body: [
          "Give each position a distinct vector and add it to the token embedding. Now “dog at position 1” and “dog at position 7” are different inputs.",
          "The model can learn that nearby positions behave differently from distant ones without any recurrent state.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 1.4], b: [2.4, 2.6], showAngle: true } },
      },
      {
        id: "rope",
        title: "Rotate queries and keys",
        kicker: "Concept",
        body: [
          "RoPE rotates the query and key vectors by an angle proportional to position, in pairs of dimensions. The dot product then depends on the angle difference.",
          "Two tokens at positions 3 and 5 get the same score as two at 103 and 105. Relative distance is what matters, and it generalises better to longer contexts.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [1.6, 2.9], showAngle: true, showDot: true } },
      },
      {
        id: "long",
        title: "Extending context",
        kicker: "Takeaway",
        body: [
          "RoPE can be rescaled to stretch a model's context window, which is how many “128k context” upgrades are done without retraining from scratch.",
          "It is not free: quality at the new lengths usually needs at least some continued training.",
        ],
        visual: { kind: "vector-space", props: { a: [2.2, 1.2], b: [1.1, 2.4], showAngle: true } },
      },
    ],
  },

  "6": {
    title: "The transformer block",
    summary: "Attention, an MLP, and the residual connections that hold it together.",
    minutes: 6,
    steps: [
      {
        id: "sublayers",
        title: "Two sublayers",
        kicker: "Concept",
        body: [
          "A block is attention followed by a small feed-forward network. Attention moves information between positions; the MLP transforms each position independently.",
          "That division of labour repeats identically in every block. GPT is this block stacked dozens of times.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 0 } },
      },
      {
        id: "residual",
        title: "Residual connections",
        kicker: "Concept",
        body: [
          "Each sublayer's output is added back to its input: x = x + f(x). The original signal survives, and gradients get a direct path backwards.",
          "Without residuals, deep stacks are nearly untrainable. With them, depth becomes an engineering choice.",
        ],
        visual: { kind: "transformer-block", props: { stage: 1 } },
      },
      {
        id: "prenorm",
        title: "Pre-norm",
        kicker: "Concept",
        body: [
          "Modern blocks normalise before each sublayer, not after. The residual path stays clean, which keeps the gradient scale stable at depth.",
          "This one ordering change is why 100-layer models train without babysitting.",
        ],
        visual: { kind: "transformer-block", props: { stage: 2, showDerivatives: true } },
      },
      {
        id: "stack",
        title: "The stack",
        kicker: "Takeaway",
        body: [
          "Token embeddings → N blocks → final norm → output projection → next-token distribution. That is the whole GPT architecture.",
          "Everything else — RoPE, GQA, SwiGLU, MoE — is an optimisation inside this skeleton.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 1 } },
      },
    ],
  },

  "7": {
    title: "Residual stream and MLP",
    summary: "The shared highway every block reads from and writes to.",
    minutes: 5,
    steps: [
      {
        id: "highway",
        title: "A shared highway",
        kicker: "Concept",
        body: [
          "Think of the residual stream as a wide bus that every block can read from and write to. Attention adds information from other positions; the MLP adds transformed features.",
          "No block owns the representation. They all accumulate into it, which is why interpretability researchers can trace features through it.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 1 } },
      },
      {
        id: "expand",
        title: "The MLP expands",
        kicker: "Concept",
        body: [
          "The feed-forward layer widens the vector by about 4×, applies a nonlinearity, then projects back down. Most of a transformer's parameters live here.",
          "Attention decides where to look. The MLP decides what to do with what it found.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 8, 4], highlightLayer: 1 } },
      },
      {
        id: "swiglu",
        title: "SwiGLU",
        kicker: "Concept",
        body: [
          "Modern MLPs use a gate: one projection passes through Swish, another is multiplied elementwise, then the result is projected back. Three matrices instead of two.",
          "It performs better per parameter, which is why Llama-style models adopted it everywhere.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 4], highlightLayer: 2 } },
        pseudocode: "h = swish(x @ W1) * (x @ W3)\ny = h @ W2",
      },
      {
        id: "facts",
        title: "Where knowledge lives",
        kicker: "Takeaway",
        body: [
          "Probing suggests factual associations concentrate in MLP weights, while attention handles routing and syntax.",
          "That is a rough map, not a clean separation — but it explains why editing an MLP direction can change what a model says.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 8, 4], highlightLayer: 2 } },
      },
    ],
  },

  "8": {
    title: "Causal masking",
    summary: "One triangle of zeros that makes generation possible.",
    minutes: 5,
    steps: [
      {
        id: "peeking",
        title: "No peeking",
        kicker: "Concept",
        body: [
          "A language model predicts the next token. If position 5 could attend to position 6, training would be cheating: the answer is right there.",
          "So the attention matrix is masked: a token may only attend to itself and earlier tokens.",
        ],
        visual: { kind: "attention-matrix", props: { row: 2, mask: true } },
      },
      {
        id: "mask",
        title: "The mask",
        kicker: "Concept",
        body: [
          "Set future scores to −∞ before the softmax, so their weights become exactly zero. The upper triangle of the matrix disappears.",
          "The first token can only see itself, so its row is a single 1. The last token sees everything.",
        ],
        visual: { kind: "attention-matrix", props: { row: 4, mask: true, showValues: true } },
      },
      {
        id: "parallel",
        title: "Parallel training",
        kicker: "Concept",
        body: [
          "Because the mask prevents peeking, one forward pass can compute the next-token prediction at every position simultaneously. A 4,000-token document gives 4,000 training examples.",
          "This is the efficiency trick that makes pretraining feasible: no recurrence, no sequential rollout, just one masked matrix multiply.",
        ],
        visual: { kind: "attention-matrix", props: { row: 5, mask: true } },
        notice: {
          tone: "note",
          text: "Training is parallel. Generation is not: you produce one token, append it, and run again.",
        },
      },
      {
        id: "generation",
        title: "Generation is sequential",
        kicker: "Takeaway",
        body: [
          "At inference time each new token needs the keys and values of everything before it. Recomputing them every step would be quadratic, so we cache them.",
          "That cache is the KV cache, and it is the reason long contexts are expensive.",
        ],
        visual: { kind: "attention-matrix", props: { row: 5, mask: true, showValues: true } },
      },
    ],
  },

  "9": {
    title: "GPT from scratch",
    summary: "The shapes, the loop, and the sampling that turns logits into text.",
    minutes: 6,
    steps: [
      {
        id: "shapes",
        title: "The shapes",
        kicker: "Concept",
        body: [
          "Input: batch × sequence × embedding. Attention: batch × heads × sequence × head_dim. Output: batch × sequence × vocabulary.",
          "Every transformer bug is a shape bug. Draw the tensor before you write the layer.",
        ],
        visual: { kind: "token-grid", props: { highlight: 1 } },
      },
      {
        id: "loop",
        title: "The loop",
        kicker: "Concept",
        body: [
          "Embed tokens, add position, run N blocks, normalise, project to vocabulary logits, softmax, sample. Append the sample and repeat.",
          "A small GPT is a few hundred lines. The hard part was finding the architecture, not implementing it.",
        ],
        visual: { kind: "transformer-block", props: { highlight: 1 } },
        pseudocode: "for _ in range(max_new):\n    logits = model(tokens)\n    next = sample(softmax(logits[-1]))\n    tokens.append(next)",
      },
      {
        id: "sample",
        title: "Sampling",
        kicker: "Concept",
        body: [
          "Greedy picks the top token every time and loops. Temperature divides the logits before softmax: below 1 sharpens, above 1 flattens.",
          "Top-p keeps the smallest set of tokens whose probability sums to p, then samples inside it. That is the knob behind most “creativity” settings.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
      },
      {
        id: "scale",
        title: "Then scale it",
        kicker: "Takeaway",
        body: [
          "The architecture does not change between a toy GPT and a frontier model. What changes is data, parameters, compute, and a great deal of engineering.",
          "Scaling laws say roughly what you get for the money. The next track is about spending it well.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
    ],
  },

  "10": {
    title: "Mixture of experts",
    summary: "More parameters, same compute — if the router behaves.",
    minutes: 6,
    steps: [
      {
        id: "dense",
        title: "Dense is wasteful",
        kicker: "Concept",
        body: [
          "In a dense model every token runs through every parameter. A 400B model costs 400B-parameter compute for each token.",
          "Most tokens do not need most of the network. That observation is the entire motivation for sparsity.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 8, 8, 4], highlightLayer: 2 } },
      },
      {
        id: "router",
        title: "Route to experts",
        kicker: "Concept",
        body: [
          "Replace the MLP with many expert MLPs and a small router. The router scores each expert and sends the token to the top 2.",
          "Only those experts run. You keep the parameter count of a huge model and pay the compute of a small one.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 4], highlightLayer: 1 } },
      },
      {
        id: "balance",
        title: "Load balancing",
        kicker: "Concept",
        body: [
          "Left alone, the router collapses onto a few experts and the rest never train. Training adds an auxiliary loss to spread tokens across experts.",
          "Even so, routing is unstable. Expert parallelism also means tokens must move between GPUs, which is a networking problem.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 3, showValues: true } },
        notice: {
          tone: "warn",
          text: "MoE is cheaper per token, not cheaper to train. You still pay for all the parameters in memory.",
        },
      },
      {
        id: "why",
        title: "Why it wins",
        kicker: "Takeaway",
        body: [
          "DeepSeek, Mixtral and most frontier open models are sparse for the same reason: loss per unit of inference compute improves.",
          "The cost moves to memory and routing. Whether that trade is good depends on whether you are serving one user or ten million.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },
};
