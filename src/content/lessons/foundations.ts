import type { Lesson, LessonContent } from "../types";

/**
 * Track 01 — Foundations.
 * Eight lessons, each a short sequence of steps. Content is data: the renderer
 * switches on `visual.kind` and passes `props` through. No lesson-specific code.
 */
export const foundations: Lesson[] = [
  {
    slug: "1",
    order: 1,
    title: "What “AI” actually means",
    summary: "Three very different machines share one label. Knowing which is which explains most of the news.",
    minutes: 4,
    steps: [
      {
        id: "three-machines",
        title: "Three machines, one label",
        kicker: "Concept",
        body: [
          "When people say AI they usually mean one of three things: a system following rules a person wrote, a system that learned numbers from examples, or a system that generates new content from what it learned.",
          "They are built differently, fail differently, and are useful for different jobs. Almost every confused AI argument is two people talking about different ones.",
        ],
        notice: {
          tone: "note",
          text: "A thermostat, a spam filter and a chatbot are all called AI. Only one of them produces something new.",
        },
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "rules",
        title: "Rules: the old way",
        kicker: "Concept",
        body: [
          "A rule engine is a decision tree typed by a human. If temperature is below 18, turn on the heat. It is transparent, testable, and completely frozen.",
          "It works when the world is stable and the rules are knowable. It collapses the moment the inputs are messy, like “is this email spam?” or “is this a cat?”.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
        pseudocode: "if temp < 18:\n    heat.on()\nelse:\n    heat.off()",
      },
      {
        id: "learned",
        title: "Learned: the middle way",
        kicker: "Concept",
        body: [
          "Instead of writing the rule, you show the machine thousands of labelled examples and let it adjust numbers until its predictions match. Nobody writes the rule; it is found.",
          "This is what most “AI” in production is: spam filters, recommendation ranks, fraud scores, credit risk. Small, boring, extremely valuable.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "generative",
        title: "Generative: learned, then sampled",
        kicker: "Concept",
        body: [
          "A generative model learns the probability distribution of its training data and then samples from it. Ask for the next word, or the next patch of pixels, and it draws a plausible continuation.",
          "Text, images, audio and video are the same recipe applied to different data. That is why one architecture family took over everything at once.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "why-it-matters",
        title: "Why the distinction matters",
        kicker: "Concept",
        body: [
          "Learned and generative systems improve with more data and compute, degrade quietly on inputs unlike their training data, and cannot tell you why they answered.",
          "That is the trade you are buying: better coverage, less certainty. Rules give you an audit trail and no flexibility; learned models give you flexibility and a confidence problem.",
        ],
        notice: {
          tone: "warn",
          text: "“It learned it” is not an explanation. The rest of this track is about what actually happens inside that sentence.",
        },
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "the-map",
        title: "The map",
        kicker: "Orientation",
        body: [
          "This track covers the machinery common to every model: data, guesses, loss, gradient descent and generalisation. Everything else in the course is that loop at a larger scale.",
          "After it: neural nets (track 02), how LLMs are trained (04), how agents use them (06), and how image models and LoRA fit in (08, 09).",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  {
    slug: "2",
    order: 2,
    title: "Data is the program",
    summary: "Before any model exists, there is a table. Its shape decides what the model can possibly learn.",
    minutes: 5,
    steps: [
      {
        id: "rows",
        title: "Rows are examples",
        kicker: "Concept",
        body: [
          "Supervised learning starts with a table. Each row is one independent case: a house, an email, a patient. Each column is something you measured.",
          "The model never sees “houses”. It sees rows of numbers and tries to reproduce one column from the others.",
        ],
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 0 } },
      },
      {
        id: "features-label",
        title: "Features and label",
        kicker: "Concept",
        body: [
          "The columns you feed in are features. The column you want out is the label. Everything else is bookkeeping.",
          "Choosing the label is the real design decision. “Will this customer churn?” and “how much will they spend?” need different labels, different data, and different models.",
        ],
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 1, labelColumn: 2 } },
      },
      {
        id: "numbers",
        title: "Everything becomes numbers",
        kicker: "Concept",
        body: [
          "Models do arithmetic, so every feature must become a number: categories become indices or one-hot vectors, text becomes token ids, images become pixel grids.",
          "A row is therefore a vector — a point in space. Learning is mostly moving that point around until it sits near similar points.",
        ],
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 2, showVector: true } },
        pseudocode: "row = [area, rooms, age]\n      [118,   3,     12]\nvec = embed(row)   # → [0.2, -1.4, 0.7, ...]",
      },
      {
        id: "leakage",
        title: "The shape is the problem",
        kicker: "Concept",
        body: [
          "One row per independent case. If two rows describe the same event, your model will memorise rather than generalise. If a feature is only known after the label, you have leakage and a beautiful demo that fails in production.",
          "This is why data work is 80% of the job. The table is the specification.",
        ],
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 3, duplicate: true } },
      },
      {
        id: "garbage",
        title: "Garbage in, confidently out",
        kicker: "Warning",
        body: [
          "A model reproduces the biases and gaps in its rows, then reports them with perfect confidence. Missing groups do not produce errors — they produce silence.",
          "The failure mode is not a crash. It is a plausible answer for people the data never described.",
        ],
        notice: {
          tone: "warn",
          text: "If a group is absent from the table, the model will still give that group an answer.",
        },
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 4, showMissing: true } },
      },
      {
        id: "rule",
        title: "The rule",
        kicker: "Takeaway",
        body: [
          "If you cannot describe your rows, you cannot trust your model. Feature lists, label definitions and collection dates are not paperwork; they are the model.",
          "Next: what a model does with those rows.",
        ],
        visual: { kind: "table-vector", props: { variant: "housing", highlightRow: 2, showVector: true } },
      },
    ],
  },

  {
    slug: "3",
    order: 3,
    title: "A model is a guess machine",
    summary: "Parameters are knobs. Training is turning them until the guesses stop being embarrassing.",
    minutes: 5,
    steps: [
      {
        id: "first-guess",
        title: "Start with a stupid guess",
        kicker: "Concept",
        body: [
          "Begin with a line through nothing in particular. It is wrong, but it is wrong in a measurable way — and that is all training needs.",
          "Every model you have used started here: random numbers, then correction, millions of times.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 0.2, intercept: 60, showResiduals: false } },
      },
      {
        id: "knobs",
        title: "Parameters are knobs",
        kicker: "Concept",
        body: [
          "A line has two knobs: slope and intercept. A neural network has millions or billions. A knob is just a number the training process is allowed to change.",
          "“Model size” usually means the count of those numbers. It says nothing about quality on its own.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 0.8, intercept: 52, showResiduals: false } },
        pseudocode: "prediction = slope * x + intercept\n# slope, intercept are the parameters",
      },
      {
        id: "residuals",
        title: "The gap is the signal",
        kicker: "Concept",
        body: [
          "For each point, compare prediction to truth. The vertical gap is the residual — the part you got wrong.",
          "No gap, no learning signal. A model that is accidentally perfect teaches you nothing about whether it will work tomorrow.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 1.1, intercept: 44, showResiduals: true } },
      },
      {
        id: "same-loop",
        title: "Every model is this",
        kicker: "Concept",
        body: [
          "An LLM predicting the next token, a diffusion model denoising an image, a ranking model ordering search results — all of them: guess, measure the gap, adjust the knobs.",
          "Only the shape of the guess and the definition of the gap change. The loop is universal.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 1.35, intercept: 41, showResiduals: true } },
      },
      {
        id: "start-simple",
        title: "Simple is a feature",
        kicker: "Takeaway",
        body: [
          "A straight line is a terrible house-price model and an excellent diagnostic. If a simple model already fails, a complex one usually just fails more expensively.",
          "Next: how to turn “the gap” into a single number you can minimise.",
        ],
        visual: { kind: "scatter-fit", props: { slope: 1.5, intercept: 40, showResiduals: true } },
      },
    ],
  },

  {
    slug: "4",
    order: 4,
    title: "Loss: scoring the guess",
    summary: "One number that says how wrong you are. Get this right and training becomes obvious.",
    minutes: 6,
    steps: [
      {
        id: "one-number",
        title: "One number for “wrong”",
        kicker: "Concept",
        body: [
          "Training needs a single number to minimise. That number is the loss: it aggregates every residual into one score. Lower is better, and zero is suspicious.",
          "The choice of loss is a choice about what mistakes matter. Mean squared error punishes big misses; cross-entropy punishes confident mistakes.",
        ],
        visual: { kind: "loss-curve", props: { w: 7.4, showGuides: true } },
        notice: {
          tone: "note",
          text: "Loss is measured on the training data. It is a training signal, not a promise about the real world.",
        },
      },
      {
        id: "squared",
        title: "Why square the error",
        kicker: "Concept",
        body: [
          "Squaring does two things: it ignores the sign (too high and too low are equally wrong) and it makes large errors count disproportionately more than small ones.",
          "That is a value judgement. If one huge error is catastrophic, squared error is right. If a single outlier should not dominate, you want absolute error instead.",
        ],
        visual: { kind: "loss-curve", props: { w: 5.6, showGuides: true } },
        pseudocode: "loss = mean((prediction - truth) ** 2)\n# one number, differentiable",
      },
      {
        id: "surface",
        title: "The loss surface",
        kicker: "Concept",
        body: [
          "Plot loss for every possible knob setting and you get a landscape. For one parameter it is a curve; for two it is a bowl; for a billion it is a landscape nobody can draw.",
          "Training is hill descent on that landscape, blindfolded. You never see the whole shape, only the slope under your feet.",
        ],
        visual: { kind: "loss-curve", props: { w: 4.4, showGuides: true, showTangent: true } },
      },
      {
        id: "bottom",
        title: "The bottom is the answer",
        kicker: "Concept",
        body: [
          "The lowest point is the best fit this model can achieve. Not the best possible model — the best version of this shape.",
          "That distinction matters later: a model can be perfectly trained and still too simple. That is underfitting, and no amount of training fixes it.",
        ],
        visual: { kind: "loss-curve", props: { w: 3.2, showGuides: true, showTangent: true } },
      },
      {
        id: "reading",
        title: "Reading the curve",
        kicker: "Concept",
        body: [
          "Steep means far from done and a large update is coming. Flat means the gradient is small, so learning slows down — and stalls if the learning rate is tiny.",
          "This is why loss curves flatten long before zero. The shape is telling you the slope, not the quality.",
        ],
        visual: { kind: "loss-curve", props: { w: 2.1, showGuides: true, showTangent: true } },
      },
      {
        id: "try",
        title: "Try it",
        kicker: "Try it",
        body: [
          "Drag the parameter and watch the loss. Notice that the lowest loss is not at zero — the best knob value is whatever the data says, not whatever feels tidy.",
          "Find the bottom by eye. That is exactly what the next lesson does with arithmetic instead of eyes.",
        ],
        visual: { kind: "loss-curve", props: { w: 6.5, interactive: true } },
      },
    ],
  },

  {
    slug: "5",
    order: 5,
    title: "Gradient descent",
    summary: "The slope points downhill. Step that way, repeatedly, with a sensible step size.",
    minutes: 7,
    steps: [
      {
        id: "slope",
        title: "The slope is a direction",
        kicker: "Concept",
        body: [
          "At any point on the loss curve, the derivative tells you which way is uphill and how steep it is. Take the negative and you are facing downhill.",
          "With millions of parameters you cannot try every direction, but you can compute this one vector — the gradient — and it always points uphill.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, steps: 0 } },
        pseudocode: "grad = dLoss/dw          # uphill\ndw   = -learning_rate * grad",
      },
      {
        id: "update",
        title: "Take a step",
        kicker: "Concept",
        body: [
          "One update: new position = old position − learning rate × gradient. The learning rate is the only number you chose; the gradient is measured.",
          "Repeat until the gradient is near zero. There is no cleverness in the loop — that is the point.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, steps: 3 } },
        pseudocode: "for step in range(n):\n    w = w - lr * grad(w)",
      },
      {
        id: "too-small",
        title: "Step too small",
        kicker: "Failure",
        body: [
          "A tiny learning rate moves in the right direction, very slowly. Training looks stable and takes forever — or stops when the budget runs out.",
          "This is the most common silent failure: nothing is broken, you just did not move far enough.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.04, steps: 4 } },
      },
      {
        id: "too-big",
        title: "Step too big",
        kicker: "Failure",
        body: [
          "A large learning rate overshoots the valley and lands higher on the other side. Then it overshoots again. Loss goes up, not down.",
          "You will recognise it instantly on a loss curve: spikes, oscillation, then NaN. The fix is usually a smaller rate or a warm-up.",
        ],
        notice: {
          tone: "warn",
          text: "Divergence is not a model problem. It is a step-size problem nine times out of ten.",
        },
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 1.05, steps: 5 } },
      },
      {
        id: "repeat",
        title: "Repeat until flat",
        kicker: "Concept",
        body: [
          "As you approach the bottom the gradient shrinks, so steps shrink on their own. That is why the same learning rate works near the start and near the end.",
          "In practice schedules decay the rate over time, and momentum smooths the path. Same idea, better bookkeeping.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.5, steps: 6 } },
      },
      {
        id: "try",
        title: "Try it",
        kicker: "Try it",
        body: [
          "Set a learning rate and step. Find a rate that settles in a few steps, then push it until it bounces. There is a range that works, not a magic number.",
          "That band — stable, fast enough, not chaotic — is what every training run is searching for.",
        ],
        visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, interactive: true } },
      },
    ],
  },

  {
    slug: "6",
    order: 6,
    title: "The training loop",
    summary: "Forward, loss, backward, update. Every model you have heard of runs this circle.",
    minutes: 6,
    steps: [
      {
        id: "forward",
        title: "Forward: make a guess",
        kicker: "Concept",
        body: [
          "Push a batch of rows through the model. Every weight participates, producing a prediction for each row.",
          "This is the only step that also happens at inference time. Serving is just forward, repeatedly, without the rest.",
        ],
        visual: { kind: "training-loop", props: { phase: 0, epoch: 1, batch: 1, loss: 0.91 } },
        pseudocode: "pred = model(batch.x)\nloss = criterion(pred, batch.y)",
      },
      {
        id: "loss",
        title: "Loss: score the batch",
        kicker: "Concept",
        body: [
          "Compare predictions to labels and average into one number. A batch of 32 gives a noisy but cheap estimate of the loss over the whole dataset.",
          "Batch size is a trade: bigger batches are steadier and more hardware-efficient, smaller batches are noisier and often generalise slightly better.",
        ],
        visual: { kind: "training-loop", props: { phase: 1, epoch: 1, batch: 1, loss: 0.91 } },
      },
      {
        id: "backward",
        title: "Backward: assign blame",
        kicker: "Concept",
        body: [
          "Backpropagation computes, for every weight, how much it contributed to the loss. It is the chain rule applied mechanically, one layer at a time, backwards.",
          "This is the expensive step. It costs roughly twice a forward pass, which is why training is slower than inference.",
        ],
        visual: { kind: "training-loop", props: { phase: 2, epoch: 1, batch: 1, loss: 0.91 } },
      },
      {
        id: "update",
        title: "Update: nudge every knob",
        kicker: "Concept",
        body: [
          "The optimiser applies the gradients. Plain SGD subtracts lr × gradient; Adam keeps running averages so each parameter gets its own effective step size.",
          "Then the batch is done and the whole loop repeats on the next one.",
        ],
        visual: { kind: "training-loop", props: { phase: 3, epoch: 1, batch: 2, loss: 0.74 } },
      },
      {
        id: "epochs",
        title: "Batches and epochs",
        kicker: "Concept",
        body: [
          "One pass over the whole dataset is an epoch. With 10,000 rows and batches of 100, an epoch is 100 updates.",
          "Loss per batch jumps around; loss per epoch is the trend you actually read. Judge with a moving average, not a single point.",
        ],
        visual: { kind: "training-loop", props: { phase: 0, epoch: 12, batch: 87, loss: 0.19 } },
      },
      {
        id: "everything",
        title: "That is the whole thing",
        kicker: "Takeaway",
        body: [
          "Scale the model, the data and the compute, and this loop is still all that is happening. GPT-class training is this circle, run for months, with engineering around it.",
          "Next: why the training loss keeps falling while the model gets worse.",
        ],
        visual: { kind: "training-loop", props: { phase: 3, epoch: 40, batch: 100, loss: 0.04 } },
      },
    ],
  },

  {
    slug: "7",
    order: 7,
    title: "Overfitting",
    summary: "The model stops learning the pattern and starts memorising the examples.",
    minutes: 6,
    steps: [
      {
        id: "memorise",
        title: "Memorising is not learning",
        kicker: "Concept",
        body: [
          "A model with enough capacity can fit the training rows perfectly, noise included. Perfect training accuracy is a warning sign, not a trophy.",
          "The test is whether it works on rows it has never seen. That is the entire point of held-out data.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 40, showBest: false } },
        notice: {
          tone: "warn",
          text: "If your training loss is near zero and your validation loss is not, you trained the noise.",
        },
      },
      {
        id: "split",
        title: "Train, validate, test",
        kicker: "Concept",
        body: [
          "Split the rows before you touch anything: train to fit, validation to choose settings, test once at the end. Peeking at the test set turns it into another validation set.",
          "With little data, cross-validation rotates the split so every row gets a turn as validation.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 12, showBest: false } },
      },
      {
        id: "uturn",
        title: "The U-turn",
        kicker: "Concept",
        body: [
          "Validation loss falls, bottoms out, then rises while training loss keeps falling. The two curves separating is the signature.",
          "The bottom of the validation curve is the moment to stop. Training past it makes the model worse at the job you care about.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 26, showBest: true } },
      },
      {
        id: "causes",
        title: "Why it happens",
        kicker: "Concept",
        body: [
          "Too much capacity for too little signal: millions of parameters and a few thousand rows. Or too many features derived from the label. Or duplicated rows across the split.",
          "It is a ratio problem — model flexibility versus evidence — not a mysterious bug.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 38, showBest: true } },
      },
      {
        id: "fixes",
        title: "What actually helps",
        kicker: "Concept",
        body: [
          "More and cleaner data helps most. Then early stopping at the validation minimum, weight decay, dropout, and simply using a smaller model.",
          "Data augmentation helps when it encodes real invariances. It hurts when it invents a world the model will never see.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 22, showBest: true } },
      },
      {
        id: "rule",
        title: "The rule",
        kicker: "Takeaway",
        body: [
          "Report validation loss, not training loss. A model that only performs on data it has seen has not learned anything useful — it has a very good memory and no judgement.",
          "Next: the same loop, stacked into layers, which is where “deep” comes from.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 22, showBest: true } },
      },
    ],
  },

  {
    slug: "8",
    order: 8,
    title: "From toy model to neural net",
    summary: "A network is the same loop, composed. That is the only real difference.",
    minutes: 6,
    steps: [
      {
        id: "neuron",
        title: "One neuron",
        kicker: "Concept",
        body: [
          "A neuron multiplies each input by a weight, adds a bias, and passes the result through a nonlinearity. That is a tiny learned function.",
          "Without the nonlinearity, stacking neurons collapses into one linear model. The bend is what makes depth worth anything.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 1], highlightLayer: 1 } },
        pseudocode: "y = activation(sum(w_i * x_i) + b)",
      },
      {
        id: "layers",
        title: "Stack into layers",
        kicker: "Concept",
        body: [
          "A layer is many neurons in parallel. Stack layers and each one transforms the previous layer’s output — early layers learn simple features, later ones combine them.",
          "In images this looks like edges, then textures, then objects. In text it looks like tokens, then syntax, then meaning.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 2], highlightLayer: 1 } },
      },
      {
        id: "compose",
        title: "Depth is composition",
        kicker: "Concept",
        body: [
          "Each layer is a function; the network is those functions chained. “Deep” learning just means many layers in that chain.",
          "More depth means more compositions, not more of the same thing. That is why a deep model can represent a staircase of abstractions a shallow one cannot.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 2], highlightLayer: 2 } },
      },
      {
        id: "backprop",
        title: "Backprop is the same gradient",
        kicker: "Concept",
        body: [
          "The loss is computed at the end. Backprop walks backwards through the chain applying the chain rule, giving every weight its share of the blame.",
          "Same gradient descent as lesson 5. The only new machinery is bookkeeping across layers.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 2], highlightLayer: 3, backward: true } },
      },
      {
        id: "why-deep",
        title: "Why this took off",
        kicker: "Concept",
        body: [
          "Three things arrived together: enough data, GPUs to run the arithmetic, and tricks (ReLU, dropout, better initialisation) that let deep stacks actually train.",
          "The maths did not change. The ability to compute it did.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 2], highlightLayer: 2 } },
      },
      {
        id: "next",
        title: "Where this goes",
        kicker: "Takeaway",
        body: [
          "You now have the entire learning recipe: rows as vectors, a parameterised guess, a loss, a gradient, an update, and a held-out check.",
          "Track 02 turns this into attention and a transformer block. Every piece you just learned stays in place.",
        ],
        visual: { kind: "network-graph", props: { layers: [3, 5, 5, 2], highlightLayer: 0 } },
      },
    ],
  },
];

export const foundationsBySlug = new Map(foundations.map((l) => [l.slug, l]));

export function getLesson(slug: string): Lesson | undefined {
  return foundationsBySlug.get(slug);
}

/** Authored content keyed by numeric slug, merged with the curriculum tree. */
export const foundationsContent: Record<string, LessonContent> = Object.fromEntries(
  foundations.map((l) => [
    l.slug,
    { title: l.title, summary: l.summary, minutes: l.minutes, steps: l.steps },
  ]),
);
