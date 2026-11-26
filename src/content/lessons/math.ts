import type { LessonContent } from "../types";

/**
 * Track 02 — Math for AI.
 * Only the maths that shows up inside a model. Each lesson is five steps.
 */
export const mathLessons: Record<string, LessonContent> = {
  "1": {
    title: "Functions are machines",
    summary: "One input, one rule, one output. Every model you will meet is a function with knobs.",
    minutes: 4,
    steps: [
      {
        id: "machine",
        title: "Input, rule, output",
        kicker: "Concept",
        body: [
          "A function takes an input, applies a fixed rule, and returns exactly one output. Write it y = f(x); the rule does not change when the input does.",
          "That is the whole idea. Everything else in this track is a question about what the rule looks like and how to change it.",
        ],
        visual: { kind: "function-plot", props: { fn: "square", x: 2 } },
        pseudocode: "y = f(x)\n# x in → rule applied → y out",
      },
      {
        id: "graph",
        title: "Read the graph",
        kicker: "Concept",
        body: [
          "The horizontal axis is the input, the vertical axis is the output. Every point on the curve is one input paired with its result.",
          "A vertical line crosses the curve at most once — that is the definition of a function, not a drawing style.",
        ],
        visual: { kind: "function-plot", props: { fn: "square", x: -2.4, showPoint: true } },
      },
      {
        id: "nonlinear",
        title: "Not everything is a line",
        kicker: "Concept",
        body: [
          "A straight line changes by the same amount for every step. A curve changes by different amounts depending on where you are.",
          "Neural networks are built almost entirely from curves, because a stack of straight lines is still a straight line.",
        ],
        visual: { kind: "function-plot", props: { fn: "cubic", x: 0.8 } },
      },
      {
        id: "compose",
        title: "Machines in a row",
        kicker: "Concept",
        body: [
          "The output of one function can be the input of the next: y = h(g(f(x))). Feed an input through three machines and you have a composition.",
          "A neural network is exactly this, repeated dozens of times, with the machines learned instead of written.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
      },
      {
        id: "knobs",
        title: "A model is a function with knobs",
        kicker: "Takeaway",
        body: [
          "A model is f(x; θ): the input x plus a pile of parameters θ. Change θ and you get a different function from the same family.",
          "Training is choosing θ so the function's outputs match reality. That is the entire job.",
        ],
        visual: { kind: "function-plot", props: { fn: "sine", x: 1.2, showPoint: true } },
      },
    ],
  },

  "2": {
    title: "The derivative is a slope",
    summary: "Zoom in far enough on any curve and it looks straight. That local slope is the derivative.",
    minutes: 5,
    steps: [
      {
        id: "average",
        title: "Average slope",
        kicker: "Concept",
        body: [
          "Between two points, slope is rise over run: how much the output changed per unit of input. That is an average over the interval.",
          "Useful, but crude. A curve can be steep at the start of an interval and flat at the end; one number hides that.",
        ],
        visual: { kind: "function-plot", props: { fn: "cubic", x: -1.6, showPoint: true } },
      },
      {
        id: "zoom",
        title: "Zoom in",
        kicker: "Concept",
        body: [
          "Shrink the interval around a single point. The average slope settles on a limit: the slope of the tangent line at that point.",
          "That limit is the derivative, written f′(x). It is a property of the point, not of the interval.",
        ],
        visual: { kind: "function-plot", props: { fn: "cubic", x: 1.4, showTangent: true, showSlope: true } },
      },
      {
        id: "sign",
        title: "Sign and size",
        kicker: "Concept",
        body: [
          "Positive means the function is increasing as you move right. Negative means decreasing. Zero means momentarily flat.",
          "The size matters too: a slope of 0.1 is a gentle nudge, a slope of 8 is a cliff. Gradient descent cares about both.",
        ],
        visual: { kind: "function-plot", props: { fn: "cubic", x: 2.9, showTangent: true, showSlope: true } },
      },
      {
        id: "gradient",
        title: "In many dimensions: the gradient",
        kicker: "Concept",
        body: [
          "A model has thousands of inputs, so it has one partial derivative per input. Collect them into a vector and you have the gradient.",
          "The gradient points in the direction of steepest increase. Walk the other way and loss goes down — that is the whole training loop.",
        ],
        visual: { kind: "function-plot", props: { fn: "cubic", x: -0.4, showTangent: true, showSlope: true } },
        notice: {
          tone: "note",
          text: "One dimension is a slope. Many dimensions is a gradient — same idea, more bookkeeping.",
        },
      },
      {
        id: "why",
        title: "Why it matters",
        kicker: "Takeaway",
        body: [
          "Derivatives tell you which way to move and how far. Everything from backpropagation to RL fine-tuning is built on this one question: which direction is downhill?",
          "If you can read a tangent line, you can read a training run.",
        ],
        visual: { kind: "function-plot", props: { fn: "sine", x: 0.6, showTangent: true, showSlope: true } },
      },
    ],
  },

  "3": {
    title: "The chain rule",
    summary: "When functions nest, their rates multiply. This single rule is backpropagation.",
    minutes: 6,
    steps: [
      {
        id: "nested",
        title: "Nested functions",
        kicker: "Concept",
        body: [
          "Composition means nesting: y = h(g(f(x))). To know how y responds to x, you cannot look at any one machine alone.",
          "Each machine has its own local rate. The chain rule says those rates multiply.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
      },
      {
        id: "multiply",
        title: "Rates multiply",
        kicker: "Concept",
        body: [
          "If f triples its input, and g doubles its input, the pair multiplies by six. Rates compose by multiplication, not addition.",
          "Tiny rates multiply into vanishingly tiny ones. That single fact explains why deep networks were hard to train for decades.",
        ],
        visual: { kind: "chain", props: { stage: 1, showDerivatives: true } },
      },
      {
        id: "backward",
        title: "Walk it backwards",
        kicker: "Concept",
        body: [
          "Compute the output forward, then walk back from the loss multiplying local derivatives as you go. Each machine only needs to report its own slope.",
          "That is backpropagation. Not a different kind of maths — the chain rule applied in reverse order.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
        pseudocode: "dy/dx = (dy/dh) * (dh/dg) * (dg/df) * (df/dx)",
      },
      {
        id: "concrete",
        title: "A concrete example",
        kicker: "Concept",
        body: [
          "Take y = (2x + 1)². The inner machine is u = 2x + 1, the outer is y = u². The inner rate is 2; the outer rate is 2u.",
          "Multiply: dy/dx = 2u · 2 = 4(2x + 1). No expanding, no shortcuts — just local slopes chained together.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
      },
      {
        id: "whole",
        title: "This is the whole trick",
        kicker: "Takeaway",
        body: [
          "A transformer is a long chain of matrix multiplies and nonlinearities. Backprop walks it once per batch and hands every weight its share of the blame.",
          "Learn this rule and the rest of training is engineering, not magic.",
        ],
        visual: { kind: "chain", props: { stage: 3, showDerivatives: true } },
      },
    ],
  },

  "4": {
    title: "Vectors are directions",
    summary: "A list of numbers is also a point, an arrow, and a direction. Models live in that space.",
    minutes: 5,
    steps: [
      {
        id: "point",
        title: "A list of numbers is a point",
        kicker: "Concept",
        body: [
          "The pair [3, 2] means three steps right, two steps up. Draw it from the origin and it becomes an arrow.",
          "In a model, every row of data and every token embedding is a vector like this — just with more coordinates.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2] } },
      },
      {
        id: "length",
        title: "Direction and length",
        kicker: "Concept",
        body: [
          "A vector carries two facts: where it points and how far it reaches. Length comes from Pythagoras: √(x² + y²).",
          "Two vectors can point the same way but differ in length. Most of the time, direction is what carries meaning.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [1.5, 1] } },
      },
      {
        id: "add",
        title: "Add and scale",
        kicker: "Concept",
        body: [
          "Adding vectors places them tip to tail. Scaling stretches or shrinks one without changing its direction.",
          "Every linear layer does exactly this, in thousands of dimensions at once.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [-1, 2.5], showSum: true } },
      },
      {
        id: "high-dim",
        title: "Dimensions you cannot draw",
        kicker: "Concept",
        body: [
          "An embedding might have 768 coordinates. You cannot picture it, but the arithmetic does not care — dot products, lengths and angles all still work.",
          "Intuition built in two dimensions transfers surprisingly far, as long as you trust the algebra.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [2, 2.6] } },
      },
      {
        id: "embeddings",
        title: "Embeddings are vectors",
        kicker: "Takeaway",
        body: [
          "Words, images and users all become vectors. Nearby vectors mean similar things, and that similarity is what retrieval and attention exploit.",
          "If you remember one thing: a vector is a position in a space where distance means something.",
        ],
        visual: { kind: "vector-space", props: { a: [2.6, 2.2], b: [3.1, 1.7] } },
      },
    ],
  },

  "5": {
    title: "Dot product is similarity",
    summary: "Multiply matching coordinates and add. The result measures how aligned two vectors are.",
    minutes: 5,
    steps: [
      {
        id: "compute",
        title: "Multiply and add",
        kicker: "Concept",
        body: [
          "The dot product of [3, 2] and [1, 3] is 3·1 + 2·3 = 9. One number out of two vectors.",
          "It is the single most common operation in a transformer: every attention score is a dot product.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [1, 3], showDot: true } },
        pseudocode: "dot(a, b) = a0*b0 + a1*b1 + ... + an*bn",
      },
      {
        id: "aligned",
        title: "It measures alignment",
        kicker: "Concept",
        body: [
          "Same direction gives a large positive number. Perpendicular gives zero. Opposite gives a large negative number.",
          "The dot product is similarity with a sign: positive means related, zero means unrelated, negative means opposed.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 1.4], b: [2.4, 1.9], showDot: true, showAngle: true } },
      },
      {
        id: "cosine",
        title: "Cosine similarity",
        kicker: "Concept",
        body: [
          "Long vectors produce bigger dot products even when their direction is the same. Divide by both lengths and the scale cancels.",
          "Cosine similarity lands in [−1, 1]: a pure direction score. Vector databases usually rank with this.",
        ],
        visual: {
          kind: "vector-space",
          props: { a: [3.2, 2.1], b: [1.4, 0.9], showDot: true, showAngle: true },
        },
        notice: {
          tone: "note",
          text: "Same direction, different length: the dot product changes, cosine similarity does not.",
        },
      },
      {
        id: "attention",
        title: "Attention is dot products",
        kicker: "Concept",
        body: [
          "A query vector is dotted with every key vector. High score means “this token is relevant to me”, and those scores become weights over the values.",
          "Attention is not a metaphor. It is a similarity search run inside the model, at every layer.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 1], b: [2.2, 2.4], showDot: true, showAngle: true } },
      },
      {
        id: "norms",
        title: "Distance and similarity",
        kicker: "Takeaway",
        body: [
          "Dot product and cosine measure alignment. Euclidean distance measures how far apart two points are. They answer different questions, and picking the wrong one quietly breaks retrieval.",
          "Know which one your index uses before you blame the model.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 2], b: [0.6, 2.8], showDot: true } },
      },
    ],
  },

  "6": {
    title: "Matrices are transformations",
    summary: "A grid of numbers that moves space. Layers are stacked transformations.",
    minutes: 6,
    steps: [
      {
        id: "grid",
        title: "A grid of numbers",
        kicker: "Concept",
        body: [
          "A matrix is a rectangular array of numbers. It has a shape: rows × columns. That shape decides what it can eat and what it produces.",
          "In a model, weights are matrices. A layer is a matrix multiply followed by a nonlinearity.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "multiply", stage: 0 } },
      },
      {
        id: "transform",
        title: "A matrix is a transformation",
        kicker: "Concept",
        body: [
          "Multiply a matrix by a vector and the vector moves: rotated, stretched, sheared. The matrix is the motion, not the point.",
          "Watch the unit square: each corner is a vector, and the matrix moves all of them at once.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "transform", stage: 0 } },
      },
      {
        id: "basis",
        title: "Watch the basis move",
        kicker: "Concept",
        body: [
          "The columns of a matrix are where the basis vectors land. Column one is where [1, 0] goes; column two is where [0, 1] goes.",
          "That is why you can read a matrix as a set of instructions about space, not just a table of numbers.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "transform", stage: 1 } },
      },
      {
        id: "multiply",
        title: "Row · column",
        kicker: "Concept",
        body: [
          "Multiplying two matrices means taking dot products: each row of the first with each column of the second. One number per pair.",
          "The inner dimensions must match. (2×3)·(3×2) works and gives 2×2; (2×3)·(2×3) does not.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "multiply", stage: 1 } },
        pseudocode: "C[i][j] = sum_k A[i][k] * B[k][j]",
      },
      {
        id: "stack",
        title: "Stacking is depth",
        kicker: "Takeaway",
        body: [
          "Two matrices in a row are one combined transformation. Stack dozens with nonlinearities between them and you get a deep network — the nonlinearity is what stops the stack collapsing into a single matrix.",
          "That is the whole architecture story in one sentence.",
        ],
        visual: { kind: "matrix-grid", props: { mode: "transform", stage: 2 } },
      },
    ],
  },

  "7": {
    title: "Probability distributions",
    summary: "A model's output is not an answer. It is a distribution over answers.",
    minutes: 5,
    steps: [
      {
        id: "uncertainty",
        title: "Uncertainty as numbers",
        kicker: "Concept",
        body: [
          "A distribution assigns a probability to each possible outcome. Every probability is between 0 and 1, and they sum to 1.",
          "This is how a model says “probably this, maybe that” instead of pretending to be certain.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1 } },
      },
      {
        id: "output",
        title: "A model's output",
        kicker: "Concept",
        body: [
          "An LLM produces one score per token in its vocabulary — tens of thousands of numbers, called logits. They are not probabilities yet.",
          "The distribution over the next token is the model's actual output. The word you see is a sample from it.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
      },
      {
        id: "softmax",
        title: "Softmax",
        kicker: "Concept",
        body: [
          "Exponentiate every logit, then divide by the total. Now everything is positive and sums to 1. Bigger logits get disproportionately more mass.",
          "Softmax is the bridge between raw scores and a probability distribution.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 3, showValues: true } },
        pseudocode: "p_i = exp(z_i) / sum_j exp(z_j)",
      },
      {
        id: "sampling",
        title: "Sampling",
        kicker: "Concept",
        body: [
          "Greedy decoding takes the highest-probability token every time — safe and repetitive. Sampling draws according to the distribution, which is why the same prompt can produce different text.",
          "Temperature reshapes the distribution before sampling: low temperature sharpens it, high temperature flattens it.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 0, showValues: true } },
      },
      {
        id: "object",
        title: "Distributions are the object",
        kicker: "Takeaway",
        body: [
          "Training compares two distributions: the model's guess and the truth. Every loss you will meet — cross-entropy, KL, DPO — is a way of measuring the gap between them.",
          "Next lesson: how to put a number on that gap.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },

  "8": {
    title: "Entropy and KL divergence",
    summary: "Surprise, uncertainty, and the exact quantity an LLM minimises when it trains.",
    minutes: 6,
    steps: [
      {
        id: "surprise",
        title: "Surprise",
        kicker: "Concept",
        body: [
          "Define the surprise of an outcome as −log p. A certain event costs zero bits; a rare event costs a lot.",
          "This is not poetry. It is the information content, and it is the unit every language-model loss is measured in.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "entropy", highlight: 4 } },
      },
      {
        id: "entropy",
        title: "Entropy is average surprise",
        kicker: "Concept",
        body: [
          "Weight each outcome's surprise by how often it happens and add it up. That is entropy: the uncertainty of the distribution itself.",
          "A uniform distribution has maximum entropy. A one-hot distribution has zero. Models that are confidently wrong are low-entropy and badly calibrated.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "entropy", showValues: true } },
        pseudocode: "H(p) = -sum_i p_i * log(p_i)",
      },
      {
        id: "cross",
        title: "Cross-entropy is the loss",
        kicker: "Concept",
        body: [
          "If the truth is p and your model says q, cross-entropy is the average surprise of p's outcomes under q. It punishes confident mistakes hardest.",
          "This is the number printed in every LLM training log. “Loss 2.31” means about 2.31 nats of surprise per token.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 1, showValues: true } },
      },
      {
        id: "kl",
        title: "KL divergence",
        kicker: "Concept",
        body: [
          "Cross-entropy minus the entropy of the truth is KL divergence: the extra surprise caused by using q instead of p. Zero only when the distributions match.",
          "It is not symmetric — KL(p‖q) ≠ KL(q‖p) — so it is a divergence, not a distance.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 3, showValues: true } },
      },
      {
        id: "signal",
        title: "Why this is the training signal",
        kicker: "Takeaway",
        body: [
          "The truth distribution is fixed, so minimising cross-entropy is the same as minimising KL. Every gradient step is trying to make the model's distribution less surprising about real text.",
          "That is the entire objective of pretraining. Everything else is data and compute.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
    ],
  },
};
