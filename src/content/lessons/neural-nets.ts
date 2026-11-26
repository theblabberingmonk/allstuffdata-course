import type { LessonContent } from "../types";

/** Track 03 — Neural nets from scratch. Four steps per lesson. */
export const neuralNetLessons: Record<string, LessonContent> = {
  "1": {
    title: "One neuron",
    summary: "A weighted sum, a bend, and the smallest unit that can learn.",
    minutes: 5,
    steps: [
      {
        id: "sum",
        title: "The weighted sum",
        kicker: "Concept",
        body: [
          "A neuron takes its inputs, multiplies each by a weight, adds a bias, and sums the result. The weights decide which inputs matter and in which direction.",
          "That is the same dot product from the maths track, plus a constant. Nothing here knows about “cats” or “spam” yet.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 1], highlightLayer: 1 } },
        pseudocode: "z = w1*x1 + w2*x2 + w3*x3 + b",
      },
      {
        id: "bend",
        title: "The bend",
        kicker: "Concept",
        body: [
          "The sum is passed through a nonlinearity. ReLU is the blunt one: keep positive values, zero out the negatives.",
          "Without this step a stack of neurons collapses into one linear function. The bend is the entire reason depth buys you anything.",
        ],
        visual: { kind: "function-plot", props: { fn: "relu", x: 0.0, showPoint: true } },
      },
      {
        id: "classifier",
        title: "A tiny classifier",
        kicker: "Concept",
        body: [
          "With two inputs, one neuron draws a line and puts everything on one side or the other. One neuron is a linear classifier, nothing more.",
          "It is still useful: many real problems are close to linearly separable, and one neuron is cheap.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 1.1, intercept: 46, showResiduals: false } },
      },
      {
        id: "compose",
        title: "Stack them",
        kicker: "Takeaway",
        body: [
          "Put many neurons side by side and you get a layer. Stack layers and each one rewrites the representation the next one sees.",
          "A neuron is not a brain cell. It is a tiny learned feature detector, and the network is a factory of them.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 4, 1], highlightLayer: 1 } },
      },
    ],
  },

  "2": {
    title: "Layers and activations",
    summary: "Width, depth, and the nonlinearity that stops the stack collapsing.",
    minutes: 5,
    steps: [
      {
        id: "parallel",
        title: "Neurons in parallel",
        kicker: "Concept",
        body: [
          "A layer is many neurons looking at the same input with different weights. Each produces one number; together they produce a vector.",
          "That vector is the new representation. The next layer never sees the raw input, only what this layer decided mattered.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 4], highlightLayer: 1 } },
      },
      {
        id: "relu",
        title: "ReLU",
        kicker: "Concept",
        body: [
          "ReLU(x) = max(0, x). It is cheap, it does not saturate for positive values, and its gradient is either 0 or 1.",
          "The flat left side is a feature: it lets a neuron switch off entirely for inputs it has decided are irrelevant.",
        ],
        visual: { kind: "function-plot", props: { fn: "relu", x: 2.2, showTangent: true, showSlope: true } },
      },
      {
        id: "sigmoid",
        title: "Sigmoid and tanh",
        kicker: "Concept",
        body: [
          "Sigmoid squashes everything into (0, 1), which is why it survives in gates and probabilities. Tanh squashes into (−1, 1).",
          "Both saturate: push the input far enough and the gradient becomes almost zero. That is why deep networks moved to ReLU-family activations.",
        ],
        visual: { kind: "function-plot", props: { fn: "sigmoid", x: 2.4, showTangent: true, showSlope: true } },
      },
      {
        id: "depth",
        title: "Depth vs width",
        kicker: "Takeaway",
        body: [
          "A wide network has many features in one place. A deep network composes features into features, which is usually more efficient per parameter.",
          "But depth multiplies the gradient problem. Every extra layer is another place for the signal to shrink — which is why the next lessons exist.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 5, 2], highlightLayer: 3 } },
      },
    ],
  },

  "3": {
    title: "Loss for classification",
    summary: "Logits, softmax, cross-entropy — and why accuracy cannot train anything.",
    minutes: 5,
    steps: [
      {
        id: "logits",
        title: "Raw scores",
        kicker: "Concept",
        body: [
          "The last layer outputs one score per class: logits. They can be negative, they do not sum to anything, and they mean nothing on their own.",
          "A bigger logit means “more likely”, but only relative to the others. That is enough to rank, and not enough to train.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1 } },
      },
      {
        id: "softmax",
        title: "Softmax",
        kicker: "Concept",
        body: [
          "Exponentiate every logit and divide by the sum. Now the numbers are positive and add to one, and a lead of two logits becomes a much bigger probability than a lead of one.",
          "The same function turns an LLM's next-token scores into the distribution it samples from.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 1, showValues: true } },
        pseudocode: "p_i = exp(z_i) / sum_j exp(z_j)",
      },
      {
        id: "cross",
        title: "Cross-entropy",
        kicker: "Concept",
        body: [
          "The label is a distribution too: one-hot, all mass on the correct class. Cross-entropy measures how surprised the model is by the truth.",
          "Confident and wrong costs the most. That is a feature — it produces a large gradient exactly where the model needs to change.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 1, showValues: true } },
      },
      {
        id: "accuracy",
        title: "Why not accuracy",
        kicker: "Takeaway",
        body: [
          "Accuracy is a step function. Nudge a weight and it usually does not change at all, so there is no slope to follow. You cannot do gradient descent on a count.",
          "Cross-entropy is a smooth surrogate that rewards getting less wrong even when the prediction is still incorrect. That is why every classifier trains on a loss, not on accuracy.",
        ],
        visual: { kind: "loss-curve", props: { w: 6.2, showTangent: true, showGuides: true } },
      },
    ],
  },

  "4": {
    title: "Backprop by hand",
    summary: "One forward pass, then local slopes multiplied backwards.",
    minutes: 6,
    steps: [
      {
        id: "forward",
        title: "Forward",
        kicker: "Concept",
        body: [
          "Push the input through every layer and keep the intermediate values. You will need them: each local derivative is evaluated at the values that actually occurred.",
          "Nothing is learned in this pass. It is bookkeeping for the one that follows.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
      },
      {
        id: "local",
        title: "Local slopes",
        kicker: "Concept",
        body: [
          "Each operation knows its own derivative. A multiply by 2 has slope 2. A square has slope 2u. A ReLU has slope 0 or 1.",
          "No layer needs to understand the loss. It only needs to answer: if my output moved by ε, how much would my input move?",
        ],
        visual: { kind: "chain", props: { stage: 1, showDerivatives: true } },
      },
      {
        id: "chain",
        title: "Multiply backwards",
        kicker: "Concept",
        body: [
          "Start at the loss with slope 1 and walk backwards, multiplying each local slope as you pass. By the time you reach the first weight you have its full share of the blame.",
          "This is the chain rule from the maths track, applied mechanically. Autograd is just this, recorded and replayed.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
        pseudocode: "dL/dw1 = dL/dy * dy/du * du/dw1",
      },
      {
        id: "everything",
        title: "Every weight at once",
        kicker: "Takeaway",
        body: [
          "A single backward pass computes the gradient for every parameter. That efficiency is why deep learning is practical at all.",
          "Forward once, backward once, update once. Everything else in this track is variations on that sentence.",
        ],
        visual: { kind: "chain", props: { stage: 3, showDerivatives: true } },
      },
    ],
  },

  "5": {
    title: "A tiny network in NumPy",
    summary: "Two inputs, one hidden layer, and a working training loop.",
    minutes: 6,
    steps: [
      {
        id: "shapes",
        title: "Shapes first",
        kicker: "Concept",
        body: [
          "Batch of 8 examples, 2 features. A hidden layer of 4 neurons needs a weight matrix of shape 2×4 and a bias of 4. The next layer is 4×1.",
          "Most bugs in from-scratch networks are shape bugs. Write the shapes down before writing the code.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 0, showVector: true } },
      },
      {
        id: "forward",
        title: "Forward in three lines",
        kicker: "Concept",
        body: [
          "h = relu(x @ W1 + b1); logits = h @ W2 + b2; loss = cross_entropy(logits, y). Matrix multiply, add, bend, repeat.",
          "That is a two-layer network. Everything bigger is this, with more shapes.",
        ],
        visual: { kind: "network-graph", props: { layers: [2, 4, 1], highlightLayer: 1 } },
        pseudocode: "h = relu(x @ W1 + b1)\nz = h @ W2 + b2\nloss = cross_entropy(z, y)",
      },
      {
        id: "backward",
        title: "Gradients by hand",
        kicker: "Concept",
        body: [
          "Backprop through the two layers gives dW2 = hᵀ @ dz and dW1 = xᵀ @ (dz @ W2ᵀ * relu′). The transpose appears because matrix calculus tracks shapes.",
          "Then the update is the same as always: parameter − learning rate × gradient.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.3, steps: 3 } },
      },
      {
        id: "xor",
        title: "Train it on XOR",
        kicker: "Takeaway",
        body: [
          "XOR is the classic test: no single line separates the classes. One hidden layer is enough; a linear model is not.",
          "If your network cannot fit XOR, the bug is in the shapes, the gradient, or the learning rate — in that order.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 24, showBest: false } },
        notice: {
          tone: "tip",
          text: "If loss stays flat at the start, check that you applied the nonlinearity. A purely linear stack cannot fit XOR.",
        },
      },
    ],
  },

  "6": {
    title: "Initialisation",
    summary: "Why zeros fail, and why the scale of random numbers decides whether training starts at all.",
    minutes: 5,
    steps: [
      {
        id: "zeros",
        title: "Zeros are useless",
        kicker: "Concept",
        body: [
          "Set every weight to zero and every neuron in a layer computes the same thing. They also receive the same gradient, so they stay identical forever.",
          "Symmetry is the enemy. You need randomness to break it, even though the final answer does not depend on the seed.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 5, 4], highlightLayer: 1 } },
      },
      {
        id: "small",
        title: "Small random",
        kicker: "Concept",
        body: [
          "Draw weights from a narrow distribution, like N(0, 0.01). Small keeps activations from exploding on the first pass.",
          "But too small is its own failure: every signal shrinks layer by layer until the network is effectively dead.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 4], highlightLayer: 2 } },
      },
      {
        id: "fanin",
        title: "Scale by fan-in",
        kicker: "Concept",
        body: [
          "A neuron with 1,000 inputs sums 1,000 terms, so its variance grows with the count. Divide the initial scale by √fan-in (Xavier) or use the ReLU-specific variants (He).",
          "This keeps the variance of activations roughly constant from layer to layer, which is what lets a 50-layer network start training at all.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2, showValues: true } },
        pseudocode: "W ~ N(0, 2 / fan_in)   # He init for ReLU",
      },
      {
        id: "symptom",
        title: "Reading the symptom",
        kicker: "Takeaway",
        body: [
          "Loss exploding immediately: initial scale too large or learning rate too high. Loss frozen: scale too small, dead ReLUs, or a missing gradient.",
          "Both look like “the model does not learn”. The curve tells you which one you have.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 10, showBest: false } },
      },
    ],
  },

  "7": {
    title: "Optimisers: SGD to Adam",
    summary: "How the update rule evolved, and which default to actually use.",
    minutes: 6,
    steps: [
      {
        id: "sgd",
        title: "Plain SGD",
        kicker: "Concept",
        body: [
          "Subtract learning rate × gradient, every step, for every parameter. It is honest and it is slow, especially in narrow valleys where the gradient zig-zags.",
          "SGD is still used deliberately: its noise can help generalisation, and it is the baseline every optimiser is measured against.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, steps: 4 } },
      },
      {
        id: "momentum",
        title: "Momentum",
        kicker: "Concept",
        body: [
          "Keep a running average of past gradients and move along that instead. Consistent directions accumulate; zig-zags cancel.",
          "It is a ball rolling downhill with mass. The same learning rate now crosses flat regions instead of stalling.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.5, steps: 5 } },
      },
      {
        id: "adam",
        title: "Adam",
        kicker: "Concept",
        body: [
          "Adam tracks two averages per parameter: the gradient (mean) and the gradient squared (variance). Dividing one by the square root of the other gives every weight its own effective step size.",
          "It is robust to badly scaled features and needs less tuning, which is why it became the default for transformers.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, interactive: true } },
        notice: {
          tone: "note",
          text: "Adam is not magic. It still diverges if the learning rate is too high, and it still overfits.",
        },
      },
      {
        id: "defaults",
        title: "Defaults that work",
        kicker: "Takeaway",
        body: [
          "lr 3e-4, β₁ 0.9, β₂ 0.999, ε 1e-8 is the canonical Adam starting point. For transformers, warm up for a few hundred steps, then decay.",
          "Change one thing at a time. Most “the optimiser is broken” stories are a learning-rate story.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.04, steps: 4 } },
      },
    ],
  },

  "8": {
    title: "Normalisation: LayerNorm and RMSNorm",
    summary: "Keep activations in a sane range so depth stays trainable.",
    minutes: 5,
    steps: [
      {
        id: "drift",
        title: "Activations drift",
        kicker: "Concept",
        body: [
          "As weights update, the distribution of each layer's outputs shifts. Layer 20 is chasing a moving target produced by layer 19.",
          "Deep networks compensate by shrinking the learning rate, which makes training slow. Normalisation fixes the target instead.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 5 } },
      },
      {
        id: "normalise",
        title: "Normalise per example",
        kicker: "Concept",
        body: [
          "LayerNorm subtracts the mean and divides by the standard deviation across the features of one example, then applies a learned scale and shift.",
          "Batch statistics are not used, so behaviour does not depend on what else is in the batch — critical for variable-length text and small batches.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2, showValues: true } },
        pseudocode: "y = gamma * (x - mean(x)) / sqrt(var(x) + eps) + beta",
      },
      {
        id: "rms",
        title: "LayerNorm vs RMSNorm",
        kicker: "Concept",
        body: [
          "RMSNorm drops the mean subtraction and divides by the root mean square. Fewer operations, one less statistic, almost the same effect.",
          "Most modern LLMs use RMSNorm for exactly that reason: at billions of tokens, a 5% cheaper normalisation is real money.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "where",
        title: "Where it sits",
        kicker: "Takeaway",
        body: [
          "Pre-norm puts normalisation before attention and the MLP; post-norm puts it after. Pre-norm trains more stably at depth and is what transformer stacks use today.",
          "Normalisation is not a detail. It is the reason “just add more layers” stopped being a joke.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 6, 2], highlightLayer: 2 } },
      },
    ],
  },

  "9": {
    title: "Regularisation and dropout",
    summary: "The tools for when training loss is great and validation loss is not.",
    minutes: 5,
    steps: [
      {
        id: "overfit",
        title: "The gap",
        kicker: "Concept",
        body: [
          "Training loss falls, validation loss bottoms out and rises. The model has started fitting noise that will never appear again.",
          "Everything below is a way to make fitting the noise harder, without making fitting the signal much harder.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 34, showBest: true } },
      },
      {
        id: "decay",
        title: "Weight decay",
        kicker: "Concept",
        body: [
          "Add λ·w² to the loss. Large weights become expensive, so the model prefers simpler functions unless the data insists.",
          "In Adam this is usually decoupled (AdamW): decay the weight directly instead of folding it into the gradient.",
        ],
        visual: { kind: "loss-curve", props: { w: 5.4, showTangent: true } },
      },
      {
        id: "dropout",
        title: "Dropout",
        kicker: "Concept",
        body: [
          "During training, randomly zero a fraction of activations and rescale the rest. The network cannot rely on any single unit being present.",
          "It is ensemble training in disguise. At inference, dropout is off and everything is used.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 4], highlightLayer: 1 } },
      },
      {
        id: "stop",
        title: "Early stopping",
        kicker: "Takeaway",
        body: [
          "Save the checkpoint with the best validation loss and stop when it stops improving for a few epochs. It is the cheapest regulariser and it never hurts.",
          "For LLMs the story is different: pretraining is usually underfit, and regularisation matters far less than data quality.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 14, showBest: true } },
      },
    ],
  },

  "10": {
    title: "A working MLP",
    summary: "Put the pieces together and read what the curves are telling you.",
    minutes: 5,
    steps: [
      {
        id: "recipe",
        title: "The recipe",
        kicker: "Concept",
        body: [
          "Data → standardise → linear → ReLU → dropout → linear → softmax → cross-entropy → Adam → early stopping.",
          "That is a complete, respectable baseline. Most tabular problems never need anything more exotic.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "hyper",
        title: "The four knobs",
        kicker: "Concept",
        body: [
          "Width, depth, learning rate, batch size. Everything else is a refinement. Width and depth trade capacity against speed; learning rate decides whether you converge at all.",
          "Start small: two layers, 128 units, lr 1e-3, batch 64. Then change one knob and watch.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "curves",
        title: "Read the curves",
        kicker: "Concept",
        body: [
          "Both flat: learning rate too low, or a bug. Training falls, validation flat: maybe underfitting capacity. Training falls, validation rises: overfitting.",
          "One glance at the two curves saves an hour of guessing.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 30, showBest: true } },
        notice: {
          tone: "warn",
          text: "A single loss number tells you almost nothing. The shape over time is the diagnostic.",
        },
      },
      {
        id: "fail",
        title: "When it fails",
        kicker: "Takeaway",
        body: [
          "Check shapes, then the gradient, then the data. A network that learns nothing is usually a bug, not a hyperparameter.",
          "Next track: attention, the mechanism that made this recipe scale to language.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
    ],
  },
};
