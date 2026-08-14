import type { AgentMotionState } from "../react";

export type RuntimePhase =
  | "searching"
  | "routing"
  | "focusing"
  | "synthesizing"
  | "remembering"
  | "delegating"
  | "planning"
  | "generating"
  | "formatting"
  | "verifying"
  | "listening"
  | "connecting";

export const MOTION_ICON_BY_PHASE: Record<RuntimePhase, AgentMotionState> = {
  searching: "radar-scan",
  routing: "route-flow",
  focusing: "focus-lock",
  synthesizing: "stream-merge",
  remembering: "memory-stack",
  delegating: "agent-handoff",
  planning: "branch-plan",
  generating: "compose-lines",
  formatting: "shape-shift",
  verifying: "verify-shield",
  listening: "signal-wave",
  connecting: "portal-link",
};
