---
name: agent-motion-icons
description: Use the bundled Agent Motion Icons resources to add original Canvas-based animated status icons to AI agent, chat, copilot, voice, workflow, tool-call, memory, RAG, and orchestration interfaces. Activate when building or modifying semantic agent activity indicators; when the user asks for animated AI icons; or when mapping runtime phases to search, routing, focus, synthesis, memory, handoff, planning, composing, shaping, verification, signal, or connection animations. Prefer the bundled resources instead of recreating the animations or adding another animation dependency.
compatibility: The React component requires React 18+ and a browser Canvas 2D environment. The engine can be used without React. The bundled standalone HTML playground runs offline in a modern browser.
metadata:
  version: "1.0.0"
  icon-count: "12"
  resource-root: resources
  implementation: canvas-2d
---

# Agent Motion Icons

Use this Skill to integrate the bundled animated icons as **semantic AI/agent status indicators**.

## Core rule

The animation must represent what the agent is currently doing. Do not randomly cycle icons in a production UI merely to create motion.

Use the files under `resources/` as the source of truth. Do not redraw or approximate the bundled animations unless the user explicitly requests a new design.

## Bundled resources

| Resource | Purpose |
|---|---|
| `resources/react/AgentMotionIcon.tsx` | React 18+ Canvas component with animation lifecycle, theme detection, reduced-motion handling, offscreen pausing, and accessibility labels |
| `resources/react/engine.ts` | Framework-independent Canvas 2D drawing engine containing all 12 animations |
| `resources/react/index.ts` | Public exports and TypeScript types |
| `resources/examples/agent-motion-icons-playground.html` | Standalone offline visual playground for all animations |
| `resources/examples/AgentStatusExample.tsx` | Minimal React integration example |
| `resources/examples/runtime-state-map.ts` | Explicit runtime-phase-to-icon mapping example |
| `resources/examples/canvas-engine-example.ts` | Non-React Canvas engine example |
| `resources/metadata/icons.json` | Machine-readable icon catalog and semantic guidance |
| `resources/docs/RESOURCE_GUIDE.md` | Human-readable resource and integration guide |

## Available states

Use only these exact `state` values:

| State | Use when the system is... |
|---|---|
| `radar-scan` | searching, retrieving, scanning code, running RAG retrieval |
| `route-flow` | routing a tool call, scheduling work, moving through a workflow |
| `focus-lock` | locating a target, narrowing context, focusing on a problem |
| `stream-merge` | merging sources, synthesizing results, combining agent outputs |
| `memory-stack` | reading/writing memory, updating an index, persisting context |
| `agent-handoff` | delegating to a sub-agent, transferring ownership, handing off work |
| `branch-plan` | planning, evaluating branches, selecting an execution path |
| `compose-lines` | generating text, drafting, summarizing, streaming a response |
| `shape-shift` | formatting, transforming structure, building an artifact |
| `verify-shield` | validating, reviewing, checking guardrails, verifying quality |
| `signal-wave` | listening to audio, processing voice, receiving a stream or signal |
| `portal-link` | connecting to MCP, an API, a remote service, or another session |

### Selection priority

When several states appear plausible, choose the most specific current operation:

1. voice/audio input → `signal-wave`
2. search/retrieval → `radar-scan`
3. connection/setup → `portal-link`
4. delegation/handoff → `agent-handoff`
5. planning/branching → `branch-plan`
6. tool/workflow routing → `route-flow`
7. context focusing → `focus-lock`
8. multi-source synthesis → `stream-merge`
9. memory/index work → `memory-stack`
10. content generation → `compose-lines`
11. structural transformation → `shape-shift`
12. validation/review → `verify-shield`

Do not expose arbitrary backend status strings directly as `state`. Create an explicit mapping layer near the UI boundary.

## Implementation procedure

When the user asks to add these icons to a project:

1. Inspect the project framework, React version, package manager, styling system, and existing status model.
2. Identify the real runtime phases or events already available. Do not invent backend events.
3. For React 18+, copy these files into one local component directory:
   - `resources/react/AgentMotionIcon.tsx`
   - `resources/react/engine.ts`
   - `resources/react/index.ts`
4. Preserve the relative imports between the three files.
5. Add an explicit mapping from runtime phases to `AgentMotionState`.
6. Render `AgentMotionIcon` only while the corresponding activity is active.
7. Add a concrete `ariaLabel` that describes the current operation.
8. Default to `theme="auto"`, `speed={1}`, and `respectReducedMotion={true}`.
9. Use approximately `20–24px` for dense inline status rows and `48–64px` for prominent/avatar-scale status displays.
10. Keep the surrounding layout compact. Style the wrapper rather than distorting the canvas with CSS transforms.
11. Remove the active animation on completion, failure, cancellation, or idle unless the product explicitly defines a passive ambient state.
12. Run the project's typecheck, tests, and build when available.

## Basic React usage

```tsx
import { AgentMotionIcon } from "./agent-motion-icons";

export function SearchStatus() {
  return (
    <div className="inline-flex items-center gap-2">
      <AgentMotionIcon
        state="radar-scan"
        size={20}
        theme="auto"
        speed={1}
        ariaLabel="正在搜索项目文件"
      />
      <span>正在搜索项目文件</span>
    </div>
  );
}
```

For a prominent status display:

```tsx
<AgentMotionIcon
  state="branch-plan"
  size={64}
  ariaLabel="正在规划执行步骤"
/>
```

## Runtime mapping pattern

```ts
import type { AgentMotionState } from "./agent-motion-icons";

type RuntimePhase =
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

const MOTION_BY_PHASE: Record<RuntimePhase, AgentMotionState> = {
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
```

Prefer this mapping close to the UI boundary so backend event names can evolve without leaking into the visual component API.

## Non-React usage

Use `resources/react/engine.ts` directly. The caller owns the canvas setup and `requestAnimationFrame` loop:

```ts
import { drawAgentMotionIcon } from "./engine";

drawAgentMotionIcon(
  context,
  "stream-merge",
  64,
  performance.now() / 1000,
  {
    foreground: "#171717",
    muted: "#7e7a74",
    accent: "#5665f5",
  },
);
```

The standalone HTML playground is for previewing and design review. Do not copy its entire page-level renderer into a React production application when the component resource is available.

## Accessibility and motion

The React component:

- renders a Canvas with `role="img"`,
- generates a default accessible label and supports a context-specific `ariaLabel`,
- respects `prefers-reduced-motion` by rendering a static representative frame,
- pauses when offscreen where `IntersectionObserver` is available,
- pauses while the browser tab is hidden,
- caps device pixel ratio at 2.

Do not wrap the component in a second perpetual CSS animation. That would defeat reduced-motion behavior and add redundant work.

## Styling

Default to the built-in monochrome foreground plus one accent color. Use the `colors` prop only when the host design system requires it:

```tsx
<AgentMotionIcon
  state="verify-shield"
  size={64}
  colors={{
    foreground: "#0f172a",
    muted: "#94a3b8",
    accent: "#16a34a",
  }}
/>
```

Prefer styling the surrounding status row or surface. Do not stretch the canvas to a different visual aspect ratio.

## When not to use these icons

Do not use them for:

- decorative hero backgrounds,
- generic non-AI page transitions,
- determinate upload/download progress,
- percentages or progress bars,
- success, failure, warning, or cancellation feedback,
- charts or data visualization,
- static navigation icons where a normal SVG icon is clearer.

Use explicit success/error icons after an operation completes instead of leaving an active animation visible.

## Review checklist

Before completing an integration, verify:

- [ ] The three React resource files were copied together and their relative imports still resolve.
- [ ] The project uses React 18+ when the React component is used.
- [ ] Every `state` is one of the 12 supported values.
- [ ] The selected icon matches a real runtime activity.
- [ ] Backend event names are mapped explicitly rather than passed through blindly.
- [ ] `theme="auto"`, `speed={1}`, and reduced-motion support remain enabled unless the user requested otherwise.
- [ ] The component has a concrete accessibility label.
- [ ] The active animation stops on completion, error, cancellation, and idle.
- [ ] No redundant animation library or render loop was added.
- [ ] The project typecheck/build passes.
