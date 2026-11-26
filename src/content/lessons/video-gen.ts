import type { LessonContent } from "../types";

/** Track 11 — Video generation. Four steps per lesson. */
export const videoLessons: Record<string, LessonContent> = {
  "1": {
    title: "Images over time",
    summary: "A video is a stack of images with a consistency requirement.",
    minutes: 4,
    steps: [
      {
        id: "frames",
        title: "Frames",
        kicker: "Concept",
        body: [
          "A 24fps video is 24 images per second. Each frame is a full pixel grid, so one minute at 720p is over 2 billion numbers before compression.",
          "A model that generates each frame independently produces flicker: every frame is plausible, the sequence is not.",
        ],
        visual: { kind: "pixel-grid", props: { channels: 3 } },
      },
      {
        id: "motion",
        title: "Motion is the new signal",
        kicker: "Concept",
        body: [
          "Two consecutive frames differ only slightly. The difference is motion — and it is where the information lives.",
          "Good video models spend most of their capacity on that difference, not on re-generating the parts that stay still.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.35 } },
      },
      {
        id: "cost",
        title: "The cost multiplies",
        kicker: "Concept",
        body: [
          "Per-frame diffusion at 24fps for 10 seconds is 240 denoising runs, each with 20–50 steps. That is thousands of network evaluations per clip.",
          "This is why video generation is measured in GPU-minutes per second of output.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
      {
        id: "compression",
        title: "Compression is mandatory",
        kicker: "Takeaway",
        body: [
          "Nobody generates raw pixels for long clips. Latent video, temporal compression and keyframe interpolation are all ways to make the problem smaller.",
          "The visible quality of a video model is often decided by its compression scheme, not its sampler.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "2": {
    title: "Latent video",
    summary: "Compress space and time, generate in the small space.",
    minutes: 5,
    steps: [
      {
        id: "vae3d",
        title: "A 3D VAE",
        kicker: "Concept",
        body: [
          "Image models compress height and width. Video models also compress time: 8× spatial and 4× temporal is typical, which is 256× fewer numbers.",
          "The decoder reconstructs a full clip, so the latent must preserve motion as well as appearance.",
        ],
        visual: { kind: "pipeline", props: { highlight: 0 } },
      },
      {
        id: "patches",
        title: "Patches and tokens",
        kicker: "Concept",
        body: [
          "The latent is cut into spatio-temporal patches — a cube of pixels across a few frames — and flattened into a token sequence.",
          "A transformer then attends across space and time together. That is a video DiT.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
      {
        id: "context",
        title: "Temporal attention",
        kicker: "Concept",
        body: [
          "Full attention over every patch of a 10-second clip is enormous. Models use factorised attention, local windows, or causal temporal attention.",
          "Each choice trades consistency against memory and latency.",
        ],
        visual: { kind: "attention-matrix", props: { row: 4 } },
      },
      {
        id: "trade",
        title: "The quality dial",
        kicker: "Takeaway",
        body: [
          "More temporal compression means longer clips and less motion detail. Less means better motion and brutal cost.",
          "Most deployed systems generate short clips and stitch, then fix consistency in a second pass.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 2 } },
      },
    ],
  },

  "3": {
    title: "Temporal consistency",
    summary: "The thing that separates video from a slideshow.",
    minutes: 6,
    steps: [
      {
        id: "flicker",
        title: "Flicker",
        kicker: "Concept",
        body: [
          "Independent frames produce colour shifts, texture boiling and objects that change identity between frames.",
          "The eye is far more sensitive to temporal inconsistency than to a single blurry frame.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.55 } },
      },
      {
        id: "attention",
        title: "Share information across time",
        kicker: "Concept",
        body: [
          "Temporal attention lets a patch in frame 10 look at the same patch in frames 1–9. That is how it keeps an object's identity.",
          "3D convolutions and optical-flow warping are older, cheaper alternatives.",
        ],
        visual: { kind: "attention-matrix", props: { row: 3, mask: true } },
      },
      {
        id: "motion",
        title: "Motion priors",
        kicker: "Concept",
        body: [
          "Models learn typical motion: hair falls, water flows, cameras pan. Violating those priors looks wrong even when every frame is sharp.",
          "That is why generated crowds and hands still fail: the motion is high-frequency and constrained.",
        ],
        visual: { kind: "chain", props: { stage: 2 } },
      },
      {
        id: "metrics",
        title: "Measuring it",
        kicker: "Takeaway",
        body: [
          "Frame quality metrics miss the point. Temporal consistency needs optical-flow error, object-identity tracking, or human preference.",
          "Watch the output at normal speed. Any metric that ignores time can be gamed by a still image.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 20, showBest: false } },
      },
    ],
  },

  "4": {
    title: "Text-to-video models",
    summary: "Diffusion transformers with a text encoder and a lot of data.",
    minutes: 5,
    steps: [
      {
        id: "architecture",
        title: "The shape",
        kicker: "Concept",
        body: [
          "Text encoder → latent video diffusion transformer → 3D decoder. The text is injected through cross-attention or concatenated embeddings.",
          "Sora-style systems are DiTs on spatio-temporal latents; earlier systems stacked image models over time.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "data",
        title: "The data problem",
        kicker: "Concept",
        body: [
          "Video captions are scarce and noisy. Most training pairs come from web video with automatic captions and filtering.",
          "Quality filtering — motion, aesthetics, text overlap — matters more than raw hours.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "physics",
        title: "Emergent physics",
        kicker: "Concept",
        body: [
          "At enough scale, models learn approximations of object permanence, gravity and cause and effect — because those predict the next frames.",
          "It is not a simulator. It is a very good pattern matcher that fails at the edges of its data.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "limits",
        title: "Current limits",
        kicker: "Takeaway",
        body: [
          "Clip length, exact control, text rendering, consistent characters across shots, and audio.",
          "Every demo is the best sample from many seeds. Evaluate distributions, not highlights.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
        notice: {
          tone: "warn",
          text: "A 10-second clip with one perfect shot is not a film pipeline. Shot-to-shot continuity is the unsolved part.",
        },
      },
    ],
  },

  "5": {
    title: "Image-to-video and keyframes",
    summary: "Anchor the start, the end, or both.",
    minutes: 5,
    steps: [
      {
        id: "anchor",
        title: "Anchor a frame",
        kicker: "Concept",
        body: [
          "Image-to-video takes a still as the first frame and generates motion from there. It gives you composition control that text alone cannot.",
          "The model conditions every denoising step on that frame, which also stabilises identity.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.4, interactive: true } },
      },
      {
        id: "keyframes",
        title: "First and last",
        kicker: "Concept",
        body: [
          "Some systems accept a start and an end frame and interpolate plausible motion between them. Useful for transitions and product shots.",
          "The hard part is making the middle physically plausible rather than a morph.",
        ],
        visual: { kind: "diffusion-strip", props: { noise: 0.6 } },
      },
      {
        id: "extend",
        title: "Extending clips",
        kicker: "Concept",
        body: [
          "Generate 10 seconds, then condition the next clip on the last frame plus a summary of what happened.",
          "Drift accumulates: colours, faces and camera direction slide over long sequences.",
        ],
        visual: { kind: "chain", props: { stage: 3, showDerivatives: true } },
      },
      {
        id: "workflow",
        title: "The production workflow",
        kicker: "Takeaway",
        body: [
          "Storyboard → keyframes → image-to-video per shot → select → edit → upscale → add audio. Generation is one step in a pipeline.",
          "Tools that ignore the editing loop are demos, not products.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },

  "6": {
    title: "Camera and motion control",
    summary: "Directing the shot instead of hoping for one.",
    minutes: 5,
    steps: [
      {
        id: "camera",
        title: "Camera as a condition",
        kicker: "Concept",
        body: [
          "Pan, tilt, zoom, dolly and orbit can be encoded as a trajectory of camera parameters and injected into the model.",
          "Without it, “slow push in” in a prompt is a suggestion the model may ignore.",
        ],
        visual: { kind: "vector-space", props: { a: [3, 1], b: [1.2, 2.8], showAngle: true } },
      },
      {
        id: "motion",
        title: "Motion control",
        kicker: "Concept",
        body: [
          "Optical flow, trajectory points or a reference video can guide how objects move. This is the video equivalent of ControlNet.",
          "The stronger the control, the more the model becomes an interpolator and the less it invents.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "physics",
        title: "Plausibility vs control",
        kicker: "Concept",
        body: [
          "Over-constrain the motion and the model produces warped frames trying to satisfy impossible trajectories.",
          "Under-constrain and you get drift. Most tools expose a strength slider for exactly this reason.",
        ],
        visual: { kind: "dual-curve", props: { epoch: 16, showBest: true } },
      },
      {
        id: "state",
        title: "Where it is going",
        kicker: "Takeaway",
        body: [
          "The direction is 3D-aware generation: consistent geometry, explicit camera, editable scenes rather than 2D clips.",
          "That is a much harder problem than making a pretty five-second sample.",
        ],
        visual: { kind: "scaling-plot", props: { highlight: 3 } },
      },
    ],
  },
};
