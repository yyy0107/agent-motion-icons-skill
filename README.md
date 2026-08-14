# Agent Motion Icons

[![Version](https://img.shields.io/badge/version-1.0.0-5665F5)](#)
[![Icons](https://img.shields.io/badge/animated_icons-12-171717)](#available-motion-states)
[![React](https://img.shields.io/badge/React-%3E%3D18-61DAFB?logo=react&logoColor=white)](#requirements)
[![Canvas](https://img.shields.io/badge/rendering-Canvas_2D-f59e0b)](#features)

**A resource-backed AI Skill with 12 original Canvas animations for semantic agent status indicators.**

[简体中文](README.zh-CN.md)

## Animated preview

<p align="center">
  <a href="https://YOUR_USERNAME.github.io/agent-motion-icons-skill/">
    <img src="assets/preview.gif" alt="Agent Motion Icons animated preview" width="100%" />
  </a>
</p>

<p align="center">
  <strong><a href="https://YOUR_USERNAME.github.io/agent-motion-icons-skill/">▶ Open the interactive HTML playground</a></strong>
  &nbsp;·&nbsp;
  <a href="resources/examples/agent-motion-icons-playground.html">View standalone HTML</a>
</p>

> GitHub README files do not execute embedded JavaScript or allow an interactive `<iframe>`. The GIF above is the reliable in-README animation preview; click it to open the complete HTML playground after GitHub Pages is enabled.

Agent Motion Icons helps AI interfaces communicate what an agent is actually doing: searching, routing tools, focusing context, synthesizing sources, writing memory, handing work to another agent, planning branches, composing text, shaping artifacts, verifying output, processing signals, or connecting to a service.

This repository can be used in two ways:

1. **As an AI Skill** — give an agent `SKILL.md` plus the bundled `resources/` so it can select and integrate the correct animation.
2. **As a component resource** — copy the React component or framework-independent Canvas engine directly into an application.

## Features

- 12 original, semantically named motion states
- React 18+ Canvas component
- Framework-independent Canvas 2D drawing engine
- No additional animation library
- Automatic light and dark theme support
- Custom foreground, muted, and accent colors
- `prefers-reduced-motion` support
- Automatic offscreen and hidden-tab pausing
- Device-pixel-ratio cap for predictable rendering cost
- Accessible Canvas labels
- Standalone offline HTML playground
- Machine-readable icon metadata

## Requirements

| Mode | Requirement |
|---|---|
| AI Skill | An agent runtime that can discover and read `SKILL.md` resources |
| React component | React 18+ and a modern browser with Canvas 2D |
| Canvas engine | A modern browser with Canvas 2D |
| Playground | Any modern browser; no build step or network connection required |

> This repository is currently a **source/resource package**, not an npm package. Copy the bundled files into your project or Skill directory.

## Quick start

### 1. Install as an AI Skill

Copy the complete repository directory into the Skills root recognized by your agent:

```text
<skills-root>/
└── agent-motion-icons/
    ├── SKILL.md
    └── resources/
```

Keep `SKILL.md` and `resources/` together. The Skill uses the bundled source files as its implementation source of truth.

Example request to an agent:

```text
Use the agent-motion-icons Skill to add semantic animated status indicators
to this React agent UI. Map the existing runtime phases instead of inventing
new backend events, and remove the active indicator when the task completes.
```

### 2. Use the React component directly

Copy the React resources:

```bash
mkdir -p src/components/agent-motion-icons
cp resources/react/* src/components/agent-motion-icons/
```

Then render an icon:

```tsx
import { AgentMotionIcon } from "./components/agent-motion-icons";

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

### 3. Use the Canvas engine without React

The engine exposes the drawing function and icon metadata independently of React:

```ts
import {
  drawAgentMotionIcon,
  type MotionPalette,
} from "./resources/react/engine";

const palette: MotionPalette = {
  foreground: "#171717",
  muted: "#7e7a74",
  accent: "#5665f5",
};

drawAgentMotionIcon(
  context,
  "stream-merge",
  64,
  performance.now() / 1000,
  palette,
);
```

When using the engine directly, the caller owns Canvas sizing, device-pixel-ratio handling, the animation loop, visibility pausing, accessibility, and reduced-motion behavior. See [`resources/examples/canvas-engine-example.ts`](resources/examples/canvas-engine-example.ts).

## Available motion states

Use the most specific state that describes the current operation.

| State | Meaning | Typical use |
|---|---|---|
| `radar-scan` | Search and retrieval | Web search, RAG retrieval, file or code scanning |
| `route-flow` | Routing and scheduling | Tool routing, workflow transitions, task scheduling |
| `focus-lock` | Focus and targeting | Narrowing context, locating a bug, selecting a target |
| `stream-merge` | Synthesis and aggregation | Combining sources, RAG fusion, multi-agent summaries |
| `memory-stack` | Memory and indexing | Reading or writing memory, index updates, persistence |
| `agent-handoff` | Delegation and transfer | Sub-agent delegation, ownership transfer, remote work |
| `branch-plan` | Planning and branching | Execution planning, decision trees, parallel branches |
| `compose-lines` | Composition and generation | Drafting, summarization, streamed text generation |
| `shape-shift` | Transformation and formatting | Artifact construction, restructuring, format conversion |
| `verify-shield` | Verification and review | Validation, guardrails, quality checks, output review |
| `signal-wave` | Voice and signals | Listening, audio processing, signal or stream reception |
| `portal-link` | Connection and handshake | MCP, APIs, remote services, session establishment |

The canonical machine-readable catalog is [`resources/metadata/icons.json`](resources/metadata/icons.json).

## Runtime mapping

Do not pass arbitrary backend strings directly into the visual component. Create an explicit UI-boundary mapping:

```ts
import type { AgentMotionState } from "./components/agent-motion-icons";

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

If the runtime exposes only a generic `isRunning` boolean, use one honest generic mapping rather than pretending the UI knows a more specific operation.

## React API

```ts
export interface AgentMotionIconProps
  extends Omit<CanvasHTMLAttributes<HTMLCanvasElement>,
    "children" | "height" | "width"> {
  state: AgentMotionState;
  size?: number;
  speed?: number;
  paused?: boolean;
  theme?: "auto" | "light" | "dark";
  colors?: Partial<MotionPalette>;
  respectReducedMotion?: boolean;
  ariaLabel?: string;
}
```

| Prop | Default | Description |
|---|---:|---|
| `state` | required | One of the 12 semantic motion states |
| `size` | `64` | Logical Canvas width and height in CSS pixels |
| `speed` | `1` | Animation speed multiplier; negative values are clamped to zero |
| `paused` | `false` | Freezes elapsed animation time |
| `theme` | `"auto"` | Uses light, dark, or OS-driven palette selection |
| `colors` | built-in palette | Overrides `foreground`, `muted`, or `accent` colors |
| `respectReducedMotion` | `true` | Renders a representative static frame when reduced motion is requested |
| `ariaLabel` | state-specific label | Provides product-specific accessible context |

Standard Canvas attributes such as `className`, `style`, `data-*`, and event handlers are also forwarded.

## Accessibility and performance

The React component:

- renders the Canvas with `role="img"`;
- provides a default label and accepts a context-specific `ariaLabel`;
- respects `prefers-reduced-motion`;
- pauses elapsed animation time while offscreen;
- avoids advancing while the tab is hidden;
- caps device pixel ratio at `2`;
- cleans up animation frames, media listeners, and observers on unmount.

Do not wrap the component in another perpetual CSS animation. It adds redundant work and can defeat reduced-motion behavior.

## Playground

Open this file directly in a browser:

```text
resources/examples/agent-motion-icons-playground.html
```

The playground is self-contained and includes:

- all 12 animations;
- large selected-state preview;
- light and dark themes;
- speed control;
- pause and reduced-motion controls;
- no CDN or build dependency.

### Publish the HTML playground with GitHub Pages

This repository includes a Pages entry file at `docs/index.html`. In GitHub:

1. Open **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select the `main` branch and `/docs` folder.
4. Replace `YOUR_USERNAME` in this README with your GitHub username.

The interactive demo will then be available at:

```text
https://YOUR_USERNAME.github.io/agent-motion-icons-skill/
```

The GIF at the top of the README remains visible even before Pages is enabled.

## Project structure

```text
agent-motion-icons/
├── README.md
├── README.zh-CN.md
├── SKILL.md
├── assets/
│   ├── cover.svg
│   ├── preview.gif
│   └── preview.png
├── docs/
│   ├── .nojekyll
│   └── index.html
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

## Design rules

- Treat motion as status communication, not decoration.
- Derive the icon from the real active operation.
- Prefer the most specific available state.
- Stop active motion on completion, failure, cancellation, or idle.
- Use explicit success and error feedback after work finishes.
- Use a progress bar for determinate percentages.
- Keep dense interfaces compact; the icon should support the status label.
- Avoid multiple active motion indicators for one operation unless they represent separate concurrent tasks.

## When not to use these icons

Use a more appropriate component for:

- decorative hero animation;
- generic page transitions;
- determinate upload or download progress;
- success and error confirmation;
- charts and data visualization;
- ordinary non-AI loading states where a spinner is clearer.

## Contributing

Contributions are welcome for:

- new semantic states with a clear AI or workflow meaning;
- rendering and lifecycle improvements;
- accessibility fixes;
- examples for additional frameworks;
- tests and visual regression tooling.

For a new state, update all of the following together:

1. `resources/react/engine.ts`
2. `resources/metadata/icons.json`
3. `SKILL.md`
4. the standalone playground
5. both README state tables

Avoid adding a state that differs only cosmetically from an existing one.

## License

A license has not been selected yet. Add a `LICENSE` file before public release. If the goal is broad reuse with attribution and minimal restrictions, the MIT License is a common option.

## Attribution

The project follows the general idea of using semantic motion to communicate agent activity. The 12 animation states and Canvas implementations bundled here are original to this project and are not intended as copies of another library's specific trajectories or artwork.
