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
    default:
      return null;
  }
}
