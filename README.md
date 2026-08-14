<!--
  Publishing checklist:
  1. Replace every YOUR_USERNAME occurrence.
  2. Replace agent-motion-icons-skill if you choose another repository name.
  3. Enable GitHub Pages if you want the Live Demo link to work.
  4. Add a LICENSE file before announcing a license publicly.
-->

<p align="center">
  <img src="./assets/cover.svg" alt="Agent Motion Icons — semantic Canvas animations for AI agent interfaces" width="100%" />
</p>

<h1 align="center">Agent Motion Icons</h1>

<p align="center">
  A bundled <strong>Skill + resources</strong> package containing 12 original Canvas 2D animations for semantic AI and agent status indicators.
</p>

<p align="center">
  <img alt="Icon count" src="https://img.shields.io/badge/animated_icons-12-5665f5" />
  <img alt="Rendering" src="https://img.shields.io/badge/rendering-Canvas_2D-171717" />
  <img alt="React" src="https://img.shields.io/badge/React-%3E%3D18-61DAFB?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178C6?logo=typescript&logoColor=white" />
  <img alt="Dependencies" src="https://img.shields.io/badge/animation_dependencies-0-2f7a45" />
</p>

<p align="center">
  <a href="https://YOUR_USERNAME.github.io/agent-motion-icons-skill/resources/examples/agent-motion-icons-playground.html"><strong>Live Demo</strong></a>
  ·
  <a href="./SKILL.md"><strong>Skill Instructions</strong></a>
  ·
  <a href="./resources/docs/RESOURCE_GUIDE.md"><strong>Resource Guide</strong></a>
</p>

---

## Overview

`agent-motion-icons` is designed for AI chat, copilot, RAG, tool-calling, workflow, voice, memory, and multi-agent interfaces.

Instead of displaying the same generic spinner for every operation, each animation represents a concrete runtime activity such as searching, routing, planning, synthesizing, remembering, delegating, composing, or verifying.

The repository can be used in two ways:

1. **As an Agent Skill** — install the entire directory so an AI coding agent can select and integrate the bundled resources.
2. **As a UI resource library** — copy the React component and framework-independent Canvas engine into an existing project.

> The animations are status visualizations, not decoration. In a production interface, always map them to the operation the agent is actually performing.

## Highlights

- 12 original animated status icons
- React 18+ component written in TypeScript
- Framework-independent Canvas 2D drawing engine
- No animation or graphics dependency
- Automatic light and dark theme palettes
- `prefers-reduced-motion` support
- Automatic offscreen and hidden-tab pausing
- Device-pixel-ratio cap for predictable rendering cost
- Accessible Canvas labels
- Standalone offline HTML playground
- Machine-readable icon metadata
- Skill instructions for AI-assisted integration

## Icon catalog

| State | Name | Recommended use |
|---|---|---|
| `radar-scan` | Radar Scan | Search, retrieval, RAG, repository scanning |
| `route-flow` | Route Flow | Tool routing, task scheduling, workflow execution |
| `focus-lock` | Focus Lock | Context focusing, target selection, problem location |
| `stream-merge` | Stream Merge | Multi-source synthesis, RAG fusion, multi-agent aggregation |
| `memory-stack` | Memory Stack | Memory reads/writes, index updates, context persistence |
| `agent-handoff` | Agent Handoff | Sub-agent delegation, ownership transfer, remote execution |
| `branch-plan` | Branch Plan | Planning, branch evaluation, execution-path selection |
| `compose-lines` | Compose Lines | Text generation, drafting, summarization, streaming output |
| `shape-shift` | Shape Shift | Formatting, structural transformation, artifact construction |
| `verify-shield` | Verify Shield | Validation, review, guardrails, quality checks |
| `signal-wave` | Signal Wave | Voice input, audio processing, streaming signals |
| `portal-link` | Portal Link | MCP, API, remote-service, and session connections |

The canonical catalog is also available as machine-readable metadata at [`resources/metadata/icons.json`](./resources/metadata/icons.json).

## Repository structure

```text
agent-motion-icons/
├── SKILL.md
├── README.md
├── assets/
│   └── cover.svg
└── resources/
    ├── react/
    │   ├── AgentMotionIcon.tsx
    │   ├── engine.ts
    │   └── index.ts
    ├── examples/
    │   ├── AgentStatusExample.tsx
    │   ├── runtime-state-map.ts
    │   ├── canvas-engine-example.ts
    │   └── agent-motion-icons-playground.html
    ├── metadata/
    │   └── icons.json
    └── docs/
        └── RESOURCE_GUIDE.md
```

## Install as a Skill

Clone the repository into your agent system's Skills directory:

```bash
git clone https://github.com/YOUR_USERNAME/agent-motion-icons-skill.git

cp -R agent-motion-icons-skill \
  <YOUR_SKILLS_DIRECTORY>/agent-motion-icons
```

Keep the complete directory structure:

```text
<YOUR_SKILLS_DIRECTORY>/
└── agent-motion-icons/
    ├── SKILL.md
    └── resources/
```

Do not copy only `SKILL.md`. The Skill intentionally references the source files under `resources/`.

### Example requests that should activate the Skill

```text
Add a semantic animation to the agent status row using the bundled Agent Motion Icons resources.
```

```text
Map my runtime phases—searching, planning, tool routing, generation, and verification—to animated status icons.
```

```text
Use the agent-motion-icons Skill to add a compact RAG retrieval indicator to this React interface.
```

## React integration

Copy all three files from `resources/react/` into one directory in your application:

```text
src/components/agent-motion-icons/
├── AgentMotionIcon.tsx
├── engine.ts
└── index.ts
```

Then render the component:

```tsx
import { AgentMotionIcon } from "@/components/agent-motion-icons";

export function SearchStatus() {
  return (
    <div className="inline-flex items-center gap-2">
      <AgentMotionIcon
        state="radar-scan"
        size={20}
        theme="auto"
        speed={1}
        ariaLabel="Searching project files"
      />

      <span>Searching project files</span>
    </div>
  );
}
```

For a prominent status surface:

```tsx
<AgentMotionIcon
  state="branch-plan"
  size={64}
  ariaLabel="Planning execution steps"
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---:|---|
| `state` | `AgentMotionState` | required | Selects one of the 12 semantic animations |
| `size` | `number` | `64` | Logical Canvas size in CSS pixels |
| `speed` | `number` | `1` | Animation-speed multiplier |
| `paused` | `boolean` | `false` | Freezes elapsed animation time |
| `theme` | `"auto" \| "light" \| "dark"` | `"auto"` | Selects the built-in palette |
| `colors` | `Partial<MotionPalette>` | — | Overrides foreground, muted, or accent colors |
| `respectReducedMotion` | `boolean` | `true` | Uses a static representative frame when reduced motion is requested |
| `ariaLabel` | `string` | generated | Describes the current operation for assistive technology |

Standard Canvas attributes such as `className`, `data-*`, and event handlers are also accepted.

## Runtime-state mapping

Do not pass arbitrary backend status strings directly into the visual component. Keep an explicit mapping close to the UI boundary:

```ts
import type { AgentMotionState } from "@/components/agent-motion-icons";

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

export const MOTION_BY_PHASE: Record<RuntimePhase, AgentMotionState> = {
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

Render an animation only while that operation is active. Replace it with explicit success, failure, cancellation, or idle feedback after the operation ends.

## Custom colors

```tsx
<AgentMotionIcon
  state="verify-shield"
  size={64}
  colors={{
    foreground: "#0f172a",
    muted: "#94a3b8",
    accent: "#16a34a",
  }}
  ariaLabel="Verifying generated output"
/>
```

Prefer changing the surrounding surface before heavily recoloring the animation. The default palette is intentionally restrained so the icon remains secondary to the status text.

## Canvas engine without React

The drawing engine can be used independently:

```ts
import { drawAgentMotionIcon } from "./engine";

const canvas = document.querySelector("canvas");
const context = canvas?.getContext("2d");

if (context) {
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
}
```

When using the engine directly, the caller owns Canvas scaling, animation scheduling, page-visibility handling, and cleanup. The React component already implements those concerns.

## Preview locally

The visual playground is a self-contained HTML file and does not require npm installation or a CDN.

Open it directly:

```bash
xdg-open resources/examples/agent-motion-icons-playground.html
```

Or serve the repository locally:

```bash
python -m http.server 4173
```

Then visit:

```text
http://localhost:4173/resources/examples/agent-motion-icons-playground.html
```

## Publish the live demo with GitHub Pages

The README's **Live Demo** link expects this address:

```text
https://YOUR_USERNAME.github.io/agent-motion-icons-skill/resources/examples/agent-motion-icons-playground.html
```

After enabling GitHub Pages for the repository, replace `YOUR_USERNAME` and, when necessary, the repository name in this README.

## Accessibility and performance

`AgentMotionIcon`:

- renders the Canvas with `role="img"`;
- supports a context-specific accessible label;
- respects `prefers-reduced-motion` by rendering a static frame;
- pauses when the Canvas is offscreen where `IntersectionObserver` is available;
- pauses while the browser tab is hidden;
- caps device pixel ratio at `2`;
- cleans up observers, media listeners, page listeners, and animation frames on unmount.

Do not wrap it in another perpetual CSS animation or add a second animation render loop.

## Design rules

1. Select the icon from the agent's real current operation.
2. Prefer the most specific semantic state available.
3. Keep inline indicators compact—usually around `20–24px`.
4. Use `48–64px` for prominent status or avatar-scale surfaces.
5. Stop active animations on success, failure, cancellation, and idle.
6. Use progress bars for determinate percentages and uploads.
7. Use explicit static icons for completed and error states.

## Originality and relationship to Thinking Orbs

This project was inspired by the broader idea of **semantic animated agent-status indicators**. Its icon concepts, geometry, trajectories, Canvas engine, component API, examples, and source code are original to this repository.

It is not an official extension of, and is not affiliated with, the `thinking-orbs` project.

## Contributing

Issues and pull requests are welcome. For a new animation, include:

- a distinct semantic purpose;
- a stable `state` identifier;
- Canvas drawing code that works at compact sizes;
- light and dark palette compatibility;
- reduced-motion behavior;
- metadata in `resources/metadata/icons.json`;
- a playground entry and usage guidance.

Avoid adding an animation that duplicates an existing state with only cosmetic differences.

## License

Choose and add a license before publishing the repository. MIT is a practical option for a small reusable UI resource, but the repository should not claim a license until a corresponding `LICENSE` file is committed.

---

<p align="center">
  Built for agent interfaces where motion communicates state—not decoration.
</p>
