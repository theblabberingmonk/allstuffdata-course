"use client";

import type { VisualKind } from "@/content/types";
import { Pipeline } from "./pipeline";
import { TableVector } from "./table-vector";
import { ScatterFit } from "./scatter-fit";
import { LossCurve } from "./loss-curve";
import { GradientBall } from "./gradient-ball";
import { TrainingLoop } from "./training-loop";
import { DualCurve } from "./dual-curve";
import { NetworkGraph } from "./network-graph";
import { FunctionPlot } from "./function-plot";
import { Chain } from "./chain";
import { VectorSpace } from "./vector-space";
import { MatrixGrid } from "./matrix-grid";
import { DistributionBars } from "./distribution-bars";
import { TokenGrid } from "./token-grid";
import { AttentionMatrix } from "./attention-matrix";
import { ScalingPlot } from "./scaling-plot";
import { PixelGrid } from "./pixel-grid";
import { DiffusionStrip } from "./diffusion-strip";
import { LoraRank } from "./lora-rank";
import { Waveform } from "./waveform";
import { Flow } from "./flow";

type Props = { kind: VisualKind; props?: Record<string, unknown> };

export function Visual({ kind, props = {} }: Props) {
  switch (kind) {
    case "pipeline":
      return <Pipeline p={props} />;
    case "table-vector":
      return <TableVector p={props} />;
    case "scatter-fit":
      return <ScatterFit p={props} />;
    case "loss-curve":
      return <LossCurve p={props} />;
    case "gradient-ball":
      return <GradientBall p={props} />;
    case "training-loop":
      return <TrainingLoop p={props} />;
    case "dual-curve":
      return <DualCurve p={props} />;
    case "network-graph":
      return <NetworkGraph p={props} />;
    case "function-plot":
      return <FunctionPlot p={props} />;
    case "chain":
      return <Chain p={props} />;
    case "vector-space":
      return <VectorSpace p={props} />;
    case "matrix-grid":
      return <MatrixGrid p={props} />;
    case "distribution-bars":
      return <DistributionBars p={props} />;
    case "token-grid":
      return <TokenGrid p={props} />;
    case "attention-matrix":
      return <AttentionMatrix p={props} />;
    case "scaling-plot":
      return <ScalingPlot p={props} />;
    case "pixel-grid":
      return <PixelGrid p={props} />;
    case "diffusion-strip":
      return <DiffusionStrip p={props} />;
    case "lora-rank":
      return <LoraRank p={props} />;
    case "waveform":
      return <Waveform p={props} />;
    case "flow":
      return <Flow p={props} />;
    default:
      return null;
  }
}
