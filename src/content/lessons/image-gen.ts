import type { LessonContent } from "../types";

/** Track 10 — Image generation. Four steps per lesson. */
export const imageLessons: Record<string, LessonContent> = {
  "1": {
    title: "Images as tensors",
    summary: "Pixels are numbers, channels are layers, and resolution is a budget.",
    minutes: 4,
    steps: [
      {
        id: "grid",
        title: "A grid of numbers",
        kicker: "Concept",
        body: [
          "An image is a grid of pixels. Each pixel is one intensity value for a single channel, usually 0–255 before normalisation.",
          "Nothing about the image is special to a model. It is an array, and the array is what the network multiplies.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 1 } },
      },
      {
        id: "channels",
        title: "Three channels",
        kicker: "Concept",
        body: [
          "Colour images stack red, green and blue grids. A 512×512 RGB image is 512 · 512 · 3 = 786,432 numbers.",
          "Latent diffusion compresses this first, because running a network at full pixel resolution is enormously expensive.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 3 } },
        notice: {
          tone: "note",
          text: "A 4K frame is ~25 million numbers. That is why video generation is measured in GPU-hours per second of output.",
        },
      },
      {
        id: "patches",
        title: "Patches, not pixels",
        kicker: "Concept",
        body: [
          "Transformers for vision cut the image into fixed patches — 16×16 squares — and treat each patch like a token.",
          "That is the same trick as tokenising text: turn a continuous grid into a short sequence of vectors.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 3 } },
      },
      {
        id: "budget",
        title: "Resolution is a budget",
        kicker: "Takeaway",
        body: [
          "Attention over 4,096 patches is already 16.7 million pairs per head. Doubling resolution quadruples the cost.",
          "Every image model is a negotiation between resolution, batch size and how many denoising steps you can afford.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
    ],
  },

  "2": {
    title: "Autoencoders and latent space",
    summary: "Compress the image, generate in the small space, decode back.",
    minutes: 5,
    steps: [
      {
        id: "encoder",
        title: "Encode",
        kicker: "Concept",
        body: [
          "An autoencoder compresses an image into a smaller grid of features — often 8× smaller in each dimension, so 64× fewer numbers.",
          "It is trained to reconstruct, so the latent must preserve what matters visually.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "latent",
        title: "The latent space",
        kicker: "Concept",
        body: [
          "The compressed representation is not a thumbnail. It is a grid of feature vectors where directions correspond to visual properties.",
          "Diffusion runs entirely in this space, which is the single biggest reason image generation became affordable.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 3 } },
      },
      {
        id: "decode",
        title: "Decode",
        kicker: "Concept",
        body: [
          "A decoder upsamples the generated latent back to pixels. The decoder is frozen during diffusion training, so it is a fixed translator.",
          "Its artefacts become the model's artefacts: if the VAE cannot render text, no prompt will fix it.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "tradeoff",
        title: "The compression trade",
        kicker: "Takeaway",
        body: [
          "More compression means faster generation and worse fine detail. Less compression means quality at a cost you cannot serve.",
          "Most deployed models sit at 8× spatial compression for exactly this reason.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
    ],
  },

  "3": {
    title: "Diffusion: noise to image",
    summary: "Learn to reverse a noising process, then run it backwards from pure noise.",
    minutes: 6,
    steps: [
      {
        id: "forward",
        title: "Destroy, gradually",
        kicker: "Concept",
        body: [
          "Training takes a real image and adds Gaussian noise in small steps until nothing but noise remains. This direction is fixed, not learned.",
          "Each step is small enough that reversing it is a tractable prediction problem.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.55 } },
      },
      {
        id: "predict",
        title: "Predict the noise",
        kicker: "Concept",
        body: [
          "A U-Net sees a noisy image and the timestep, and predicts the noise that was added. Remove it and you are slightly closer to the original.",
          "The target is noise, not the image. That parameterisation turns a hard generation problem into many easy denoising problems.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.75 } },
        pseudocode: "noise = UNet(x_t, t, condition)\nx_{t-1} = (x_t - noise * scale) / sqrt(alpha_t) + ...",
      },
      {
        id: "reverse",
        title: "Generate by reversing",
        kicker: "Concept",
        body: [
          "At inference, start from pure noise and run the learned reverse process for 20–50 steps. Each step removes a little noise.",
          "The same model, the same weights, just a different starting point — and any sample is a new image.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.25 } },
      },
      {
        id: "loop",
        title: "It is a loop, not a stroke",
        kicker: "Takeaway",
        body: [
          "There is no canvas. There is a tensor being refined, and the model's opinion of what the image should be changes at every step.",
          "That is why seeds matter and why intermediate steps can look like different images.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.9 } },
      },
    ],
  },

  "4": {
    title: "The denoising loop",
    summary: "Steps, schedulers, and the cost of each refinement.",
    minutes: 5,
    steps: [
      {
        id: "steps",
        title: "How many steps",
        kicker: "Concept",
        body: [
          "More steps usually means better detail and always means more compute. Beyond a point the curve flattens and you pay for nothing.",
          "Distilled models cut 50 steps to 4–8 by learning a bigger jump per step.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.6 } },
      },
      {
        id: "scheduler",
        title: "The scheduler",
        kicker: "Concept",
        body: [
          "The noise schedule decides how much is removed at each step. Too aggressive early and structure is lost; too timid and you need hundreds of steps.",
          "DDPM, DDIM, Euler and DPM-Solver are different discretisations of the same reverse process.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "seed",
        title: "Seeds and determinism",
        kicker: "Concept",
        body: [
          "The initial noise tensor is drawn from a seed. Same seed, same prompt, same sampler, same image — usually.",
          "Different hardware or batch size can change the result, which is why reproducibility in image generation is approximate.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 0 } },
      },
      {
        id: "cost",
        title: "What it costs",
        kicker: "Takeaway",
        body: [
          "A 1024² image at 30 steps is roughly 30 forward passes of a large U-Net or DiT. Video multiplies that by frames.",
          "Every quality knob has a price tag attached, and the price is GPU seconds.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
    ],
  },

  "5": {
    title: "Classifier-free guidance",
    summary: "One knob that decides how literally the prompt is followed.",
    minutes: 5,
    steps: [
      {
        id: "conditional",
        title: "Conditional and unconditional",
        kicker: "Concept",
        body: [
          "The model is trained both with the prompt and with an empty prompt. That gives two predictions for the same noisy image.",
          "The difference between them is the direction the prompt is pushing.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "extrapolate",
        title: "Extrapolate",
        kicker: "Concept",
        body: [
          "Guidance combines them: prediction = uncond + scale · (cond − uncond). Scale 1 is normal, scale 7 means “push much harder toward the prompt”.",
          "Extrapolating beyond the training distribution is exactly why high guidance produces saturated, over-contrasted images.",
        ],
        visual: { kind: "chain", props: { stage: 2, showDerivatives: true } },
        pseudocode: "eps = eps_uncond + s * (eps_cond - eps_uncond)",
      },
      {
        id: "tradeoff",
        title: "The trade",
        kicker: "Concept",
        body: [
          "Low guidance: prompt adherence is loose, diversity is high, images are softer. High guidance: literal, sometimes fried.",
          "Most interfaces hide this as a “prompt strength” slider. Now you know what it is doing.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
      {
        id: "why",
        title: "Why it works",
        kicker: "Takeaway",
        body: [
          "Guidance is a form of score amplification. It sharpens the conditional distribution at the cost of calibration.",
          "It is the image analogue of lowering temperature, except it can also destroy the image.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", highlight: 1, showValues: true } },
      },
    ],
  },

  "6": {
    title: "Inpainting and editing",
    summary: "Generate inside a mask, keep everything outside it.",
    minutes: 5,
    steps: [
      {
        id: "mask",
        title: "A mask",
        kicker: "Concept",
        body: [
          "Inpainting gives the model an image plus a binary mask of the region to regenerate. Everything outside is preserved.",
          "The masked region is replaced with noise and denoised with the rest of the image as context.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.4, interactive: true } },
      },
      {
        id: "context",
        title: "Context is everything",
        kicker: "Concept",
        body: [
          "The model conditions on the unmasked pixels, so lighting, perspective and style bleed into the fill.",
          "Too little context and the patch floats. Too much and the model refuses to change anything.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 3 } },
      },
      {
        id: "edit",
        title: "Instruction editing",
        kicker: "Concept",
        body: [
          "Newer systems accept an instruction — “make it night” — and edit the latent directly, without a mask you drew by hand.",
          "They are trained on paired before/after data, which is expensive to collect and easy to get wrong.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "seams",
        title: "Seams and consistency",
        kicker: "Takeaway",
        body: [
          "The hard part is not filling the hole; it is making the fill agree with the edges at full resolution.",
          "That is why inpainting pipelines often blend, re-encode, or run a second low-strength pass over the seam.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 1 } },
      },
    ],
  },

  "7": {
    title: "ControlNet",
    summary: "Add a second condition that constrains geometry.",
    minutes: 5,
    steps: [
      {
        id: "problem",
        title: "Text is a weak constraint",
        kicker: "Concept",
        body: [
          "A prompt can describe a pose but cannot specify where the left elbow goes. Text leaves geometry underdetermined.",
          "ControlNet adds a spatial condition: a depth map, a pose skeleton, an edge map, or a scribble.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "copy",
        title: "A frozen copy",
        kicker: "Concept",
        body: [
          "ControlNet trains a copy of the encoder blocks and connects them to the frozen base model with zero-initialised layers.",
          "Because the base stays frozen, you keep its knowledge and add control cheaply — the same logic as an adapter.",
        ],
        visual: { kind: "network-graph", props: { layers: [4, 6, 6, 4], highlightLayer: 2 } },
      },
      {
        id: "types",
        title: "Types of control",
        kicker: "Concept",
        body: [
          "Canny edges, depth, normal maps, human pose, segmentation masks, and line art each need their own ControlNet.",
          "You can stack them, but every extra condition narrows the output and fights the others.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "production",
        title: "Where it earns its keep",
        kicker: "Takeaway",
        body: [
          "Product shots, architectural renders, character consistency and storyboarding: anywhere composition must be repeatable.",
          "Prompt-only generation is for exploration. Control is for production.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "8": {
    title: "LoRA for image models",
    summary: "Teach a diffusion model a style or a face without retraining it.",
    minutes: 5,
    steps: [
      {
        id: "why",
        title: "Why adapters",
        kicker: "Concept",
        body: [
          "A full fine-tune of a diffusion model is expensive and destroys the base model's generality. People want one model plus swappable styles.",
          "LoRA adds small low-rank updates to attention and MLP weights, trained on a few dozen images.",
        ],
        visual: { kind: "lora-rank", props: { rank: 8 } },
      },
      {
        id: "train",
        title: "Training one",
        kicker: "Concept",
        body: [
          "Caption 20–100 images, freeze the base, train the adapters for a few thousand steps. On one consumer GPU that is an afternoon.",
          "Overfitting is the failure mode: the LoRA memorises the training set and refuses new prompts.",
        ],
        visual: { kind: "lora-rank", props: { rank: 32, interactive: true } },
      },
      {
        id: "use",
        title: "Using several",
        kicker: "Concept",
        body: [
          "Adapters can be combined with weights, which is how people mix a style LoRA with a character LoRA.",
          "They can also conflict. Two adapters pushing the same weights in different directions produce mush.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "limits",
        title: "What LoRA cannot do",
        kicker: "Takeaway",
        body: [
          "A style adapter cannot add knowledge the base model lacks, and it cannot fix anatomy the base gets wrong.",
          "It is a cheap, reversible bias — not a new model.",
        ],
        visual: { kind: "lora-rank", props: { rank: 4 } },
        notice: {
          tone: "note",
          text: "Same idea as text LoRA: W′ = W + (α/r)·B·A, with W frozen.",
        },
      },
    ],
  },
};
