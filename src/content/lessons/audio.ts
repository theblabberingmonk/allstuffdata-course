import type { LessonContent } from "../types";

/** Track 12 — Audio & speech. Four steps per lesson. */
export const audioLessons: Record<string, LessonContent> = {
  "1": {
    title: "Audio is a waveform",
    summary: "Pressure over time, sampled thousands of times a second.",
    minutes: 4,
    steps: [
      {
        id: "wave",
        title: "Wiggles of pressure",
        kicker: "Concept",
        body: [
          "A microphone turns air pressure into a voltage, then into a sequence of numbers. One second of speech is typically 16,000 samples.",
          "Pitch is how fast the wave repeats; loudness is its amplitude; timbre is the shape, which is why two voices at the same pitch still sound different.",
        ],
        visual: { kind: "waveform", props: { mode: "wave" } },
      },
      {
        id: "sampling",
        title: "Sampling and bit depth",
        kicker: "Concept",
        body: [
          "Sampling rate decides the highest frequency you can represent. At 16kHz you can capture speech; music usually wants 44.1kHz.",
          "Bit depth decides how finely you measure amplitude. 16-bit is the usual floor; 24-bit leaves room for editing.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 3, showVector: true } },
      },
      {
        id: "channels",
        title: "Mono, stereo, and arrays",
        kicker: "Concept",
        body: [
          "Stereo is two waveforms. A microphone array adds phase differences that let a model estimate direction.",
          "For speech recognition, mono at 16kHz is the canonical input. Extra channels are usually downmixed.",
        ],
        visual: { kind: "waveform", props: { mode: "wave" } },
      },
      {
        id: "problem",
        title: "Why raw samples are awkward",
        kicker: "Takeaway",
        body: [
          "16,000 numbers per second is a terrible sequence for attention. A minute of audio is nearly a million tokens.",
          "So audio models almost never work on raw samples. They compress time into frames or tokens first.",
        ],
        visual: { kind: "waveform", props: { mode: "tokens" } },
      },
    ],
  },

  "2": {
    title: "Spectrograms and tokens",
    summary: "Turn time-domain audio into a time-frequency picture, then into a sequence.",
    minutes: 5,
    steps: [
      {
        id: "stft",
        title: "The spectrogram",
        kicker: "Concept",
        body: [
          "Slice the waveform into short overlapping windows, run a Fourier transform on each, and stack the results. You get a grid: frequency by time, intensity by energy.",
          "This is a picture of sound, and convolutional or transformer models handle pictures well.",
        ],
        visual: { kind: "waveform", props: { mode: "spectrogram" } },
      },
      {
        id: "mel",
        title: "Mel scale",
        kicker: "Concept",
        body: [
          "Human hearing is not linear in frequency: we are far more sensitive around speech. The mel scale warps the frequency axis to match perception.",
          "Mel spectrograms are the standard input for speech models and the standard output target for vocoders.",
        ],
        visual: { kind: "waveform", props: { mode: "spectrogram" } },
      },
      {
        id: "tokens",
        title: "Discrete audio tokens",
        kicker: "Concept",
        body: [
          "Vector-quantise the frames of a learned representation and you get audio tokens — the same shape as text tokens.",
          "Now a single transformer can model speech, music and text in one sequence, which is how modern voice models are built.",
        ],
        visual: { kind: "waveform", props: { mode: "tokens", highlight: 2 } },
        pseudocode: "frames = encode(audio)\ntokens = vq(frames)   # 50–100 tokens / second",
      },
      {
        id: "rate",
        title: "The compression ratio",
        kicker: "Takeaway",
        body: [
          "Raw audio is 16,000 numbers per second. A neural codec can get that to 50–100 tokens per second — a 200× reduction.",
          "Everything about real-time voice depends on that number.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
      },
    ],
  },

  "3": {
    title: "Speech-to-text",
    summary: "The most mature audio model, and still the one people misjudge.",
    minutes: 5,
    steps: [
      {
        id: "pipeline",
        title: "The pipeline",
        kicker: "Concept",
        body: [
          "Audio → features → encoder → decoder → text. Modern systems are end-to-end: a transformer consumes spectrogram frames and emits text tokens.",
          "Whisper-style models are trained on hundreds of thousands of hours of weakly labelled audio across many languages.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "streaming",
        title: "Streaming vs batch",
        kicker: "Concept",
        body: [
          "Batch transcription waits for the whole file. Streaming transcribes chunks as they arrive, with a latency budget and partial hypotheses.",
          "Streaming is harder: the model must revise earlier words without rewriting the whole transcript.",
        ],
        visual: { kind: "chain", props: { stage: 1 } },
      },
      {
        id: "errors",
        title: "Where it fails",
        kicker: "Concept",
        body: [
          "Names, numbers, accents, overlapping speakers and domain jargon. Also punctuation and casing, which most models now infer but still get wrong.",
          "Word error rate hides the distribution: a model that is 5% WER overall can be 30% on your users' names.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
        notice: {
          tone: "warn",
          text: "Always evaluate ASR on your own audio. Benchmark WER on clean read speech says little about phone calls.",
        },
      },
      {
        id: "diarisation",
        title: "Who said what",
        kicker: "Takeaway",
        body: [
          "Diarisation segments audio by speaker, separately from transcription. Timestamps plus speaker labels turn a transcript into a meeting record.",
          "It is a clustering problem on voice embeddings, and it degrades badly with crosstalk.",
        ],
        visual: { kind: "waveform", props: { mode: "tokens", highlight: 4 } },
      },
    ],
  },

  "4": {
    title: "Text-to-speech",
    summary: "From letters to a waveform that sounds like a person.",
    minutes: 5,
    steps: [
      {
        id: "stages",
        title: "Text → tokens → audio",
        kicker: "Concept",
        body: [
          "Classic TTS had separate stages: text normalisation, phonemes, acoustic model, vocoder. Neural TTS collapsed most of it into one model.",
          "Modern systems predict audio tokens autoregressively, then a decoder turns tokens into a waveform.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
      },
      {
        id: "prosody",
        title: "Prosody is the hard part",
        kicker: "Concept",
        body: [
          "Pronunciation is solved. Rhythm, stress, pauses and emotion are not. Flat TTS is intelligible and exhausting.",
          "Prosody depends on meaning, so better TTS is partly a language-modelling problem.",
        ],
        visual: { kind: "waveform", props: { mode: "wave" } },
      },
      {
        id: "latency",
        title: "Latency",
        kicker: "Concept",
        body: [
          "A voice agent needs the first audio chunk in a few hundred milliseconds, not the whole sentence. That constrains model size and decoding.",
          "Streaming vocoders and chunked synthesis are what make conversational latency possible.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 1, showVector: true } },
      },
      {
        id: "quality",
        title: "Evaluating it",
        kicker: "Takeaway",
        body: [
          "MOS scores from humans are the ground truth, but they are expensive and inconsistent. Word error rate from a second ASR model is a cheap proxy.",
          "Always listen to samples. Metrics miss the uncanny parts.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "one", highlight: 2 } },
      },
    ],
  },

  "5": {
    title: "Voice cloning",
    summary: "A few seconds of reference audio, and a model that sounds like you.",
    minutes: 5,
    steps: [
      {
        id: "zero",
        title: "Zero-shot cloning",
        kicker: "Concept",
        body: [
          "Give the model a short reference clip and it conditions generation on a speaker embedding. No fine-tuning, no hours of data.",
          "That is impressive and it is also the entire deepfake problem in one sentence.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "embedding",
        title: "Speaker embeddings",
        kicker: "Concept",
        body: [
          "A speaker encoder maps audio to a vector that captures timbre, not words. Similar voices land near each other.",
          "The TTS model is conditioned on that vector, so the same text can be spoken in any enrolled voice.",
        ],
        visual: { kind: "vector-space", props: { a: [2.8, 1.9], b: [2.4, 2.2], showAngle: true, showDot: true } },
      },
      {
        id: "fine",
        title: "Fine-tuned cloning",
        kicker: "Concept",
        body: [
          "For a specific voice, fine-tuning on 30 minutes of clean audio gives much higher fidelity than zero-shot.",
          "This is where consent, licensing and watermarking stop being optional.",
        ],
        visual: { kind: "lora-rank", props: { rank: 16 } },
      },
      {
        id: "ethics",
        title: "The part that matters",
        kicker: "Takeaway",
        body: [
          "Voice is biometric. Cloning without consent is fraud in most jurisdictions and a trust problem everywhere.",
          "Provenance watermarks and consent records are the minimum, not a nice-to-have.",
        ],
        visual: { kind: "pipeline", props: { highlight: 2 } },
        notice: {
          tone: "warn",
          text: "Do not ship voice cloning without an explicit consent flow and a way to report impersonation.",
        },
      },
    ],
  },

  "6": {
    title: "Music generation",
    summary: "Long-range structure, not just pleasant local texture.",
    minutes: 5,
    steps: [
      {
        id: "long",
        title: "Music is long",
        kicker: "Concept",
        body: [
          "A three-minute track is millions of samples. Local audio quality is the easy part; verse-chorus structure and key consistency are not.",
          "Models work in compressed token spaces so they can see minutes of context at once.",
        ],
        visual: { kind: "waveform", props: { mode: "tokens" } },
      },
      {
        id: "conditioning",
        title: "Conditioning",
        kicker: "Concept",
        body: [
          "Text prompts, melody, chords, tempo, reference audio and stems are all conditions. Each one narrows the output.",
          "The best systems let you regenerate a section while keeping the rest, which requires a model that respects boundaries.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
      {
        id: "stems",
        title: "Stems and editing",
        kicker: "Concept",
        body: [
          "Separating a mix into vocals, drums, bass and other is a mature source-separation problem. It is often more useful than generating from scratch.",
          "Editing workflows — extend, inpaint a bar, change the instrument — are where producers actually spend time.",
        ],
        visual: { kind: "distribution-bars", props: { mode: "two", showValues: true } },
      },
      {
        id: "rights",
        title: "Rights and provenance",
        kicker: "Takeaway",
        body: [
          "Training data licensing is unresolved and litigated. Output ownership depends on jurisdiction and terms of service.",
          "If you build on generated music, keep records of the model, prompt and generation date.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 4, showVector: true } },
      },
    ],
  },

  "7": {
    title: "Real-time voice agents",
    summary: "Speech in, speech out, under a latency budget that humans notice.",
    minutes: 6,
    steps: [
      {
        id: "loop",
        title: "The loop",
        kicker: "Concept",
        body: [
          "Listen → transcribe → think → speak, or an end-to-end speech model that skips the text middle. Both are used.",
          "The hard part is that all four stages share one latency budget of roughly 500–800ms before conversation feels wrong.",
        ],
        visual: { kind: "chain", props: { stage: 0 } },
      },
      {
        id: "barge",
        title: "Barge-in and turn-taking",
        kicker: "Concept",
        body: [
          "Humans interrupt. The agent must detect speech while speaking, stop, and listen — without treating its own echo as input.",
          "Turn detection is a model in itself: silence is not the same as a finished thought.",
        ],
        visual: { kind: "waveform", props: { mode: "wave" } },
      },
      {
        id: "latency",
        title: "Budget arithmetic",
        kicker: "Concept",
        body: [
          "ASR 150ms + LLM first token 300ms + TTS first chunk 150ms already puts you at 600ms before network jitter.",
          "Every hop you remove is worth more than a model upgrade. Colocate, stream and cache.",
        ],
        visual: { kind: "table-vector", props: { highlightRow: 2, showVector: true } },
        notice: {
          tone: "note",
          text: "Measure time-to-first-audio, not total generation time. That is what the caller experiences.",
        },
      },
      {
        id: "failure",
        title: "Failure modes",
        kicker: "Takeaway",
        body: [
          "Talking over the user, hallucinated confirmations, misheard numbers, and loops when ASR returns nonsense.",
          "Read back critical values (“you said 4:15, correct?”) rather than trusting the transcript.",
        ],
        visual: { kind: "pipeline", props: { highlight: 1 } },
      },
    ],
  },
};
