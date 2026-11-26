import type { LessonContent } from "../types";
import { foundationsContent } from "./foundations";
import { mathLessons } from "./math";
import { neuralNetLessons } from "./neural-nets";
import { transformerLessons } from "./transformers";
import { trainingLessons } from "./training-llms";
import { imageLessons } from "./image-gen";
import { finetuneLessons } from "./finetuning";
import { agentLessons } from "./agents";
import { audioLessons } from "./audio";
import { videoLessons } from "./video-gen";
import { inferenceLessons } from "./inference";
import { codingAgentLessons } from "./coding-agents";
import { promptingLessons } from "./prompting-rag";
import { safetyLessons } from "./safety";
import { mlopsLessons } from "./mlops";
import { openModelLessons } from "./open-models";
import { hardwareLessons } from "./hardware";
import { capstoneLessons } from "./capstone";

/**
 * Authored lessons, keyed by track slug and then by numeric lesson slug.
 * A track can be fully listed in the curriculum while only some lessons exist here.
 */
export const lessonContent: Record<string, Record<string, LessonContent>> = {
  foundations: foundationsContent,
  math: mathLessons,
  "neural-nets": neuralNetLessons,
  transformers: transformerLessons,
  "training-llms": trainingLessons,
  "image-gen": imageLessons,
  finetuning: finetuneLessons,
  agents: agentLessons,
  audio: audioLessons,
  "video-gen": videoLessons,
  inference: inferenceLessons,
  "coding-agents": codingAgentLessons,
  "prompting-rag": promptingLessons,
  safety: safetyLessons,
  mlops: mlopsLessons,
  "open-models": openModelLessons,
  hardware: hardwareLessons,
  capstone: capstoneLessons,
};
