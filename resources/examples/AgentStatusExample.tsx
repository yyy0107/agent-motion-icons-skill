import { AgentMotionIcon } from "../react";

export function AgentStatusExample({
  phase,
  label,
}: {
  phase: "searching" | "planning" | "generating" | "verifying";
  label: string;
}) {
  const state = {
    searching: "radar-scan",
    planning: "branch-plan",
    generating: "compose-lines",
    verifying: "verify-shield",
  } as const;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        color: "inherit",
      }}
    >
      <AgentMotionIcon
        state={state[phase]}
        size={20}
        theme="auto"
        speed={1}
        ariaLabel={label}
      />
      <span>{label}</span>
    </div>
  );
}
