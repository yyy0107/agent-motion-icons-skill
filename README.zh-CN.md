# Agent Motion Icons

[![Version](https://img.shields.io/badge/version-1.0.0-5665F5)](#)
[![Icons](https://img.shields.io/badge/animated_icons-12-171717)](#可用动画状态)
[![React](https://img.shields.io/badge/React-%3E%3D18-61DAFB?logo=react&logoColor=white)](#运行要求)
[![Canvas](https://img.shields.io/badge/rendering-Canvas_2D-f59e0b)](#主要特性)

**一个附带完整资源的 AI Skill，提供 12 个原创 Canvas 动画，用于表达 Agent 当前真实运行状态。**

[English](README.md)

## 动画预览

<p align="center">
  <a href="https://YOUR_USERNAME.github.io/agent-motion-icons-skill/">
    <img src="assets/preview.gif" alt="Agent Motion Icons 动画预览" width="100%" />
  </a>
</p>

<p align="center">
  <strong><a href="https://YOUR_USERNAME.github.io/agent-motion-icons-skill/">▶ 打开可交互 HTML Playground</a></strong>
  &nbsp;·&nbsp;
  <a href="resources/examples/agent-motion-icons-playground.html">查看单文件 HTML</a>
</p>

> GitHub README 不会执行嵌入的 JavaScript，也会过滤交互式 `<iframe>`。上方 GIF 是 README 内可靠的动画预览；启用 GitHub Pages 后，点击它即可打开完整 HTML Playground。

Agent Motion Icons 用动画向用户解释 Agent 正在做什么：搜索、工具路由、聚焦上下文、融合多来源、读写记忆、转派子 Agent、规划分支、生成文本、构建产物、验证结果、处理信号或连接外部服务。

本仓库有两种使用方式：

1. **作为 AI Skill 使用**：把 `SKILL.md` 与 `resources/` 一起交给 Agent，让 Agent 自动选择并接入正确的动画。
2. **作为组件资源使用**：直接把 React 组件或与框架无关的 Canvas 引擎复制到项目中。

## 主要特性

- 12 个具有明确语义的原创动画状态
- React 18+ Canvas 组件
- 与框架无关的 Canvas 2D 绘制引擎
- 不依赖额外动画库
- 自动适配浅色和深色主题
- 支持自定义前景色、弱化色和强调色
- 支持 `prefers-reduced-motion`
- 自动暂停离屏动画和隐藏标签页中的时间推进
- 限制设备像素比，控制渲染成本
- Canvas 无障碍标签
- 单文件离线 Playground
- 机器可读的动画元数据

## 运行要求

| 使用方式 | 要求 |
|---|---|
| AI Skill | Agent 运行时能够发现并读取 `SKILL.md` 及其资源 |
| React 组件 | React 18+，浏览器支持 Canvas 2D |
| Canvas 引擎 | 浏览器支持 Canvas 2D |
| Playground | 任意现代浏览器，不需要构建，也不需要联网 |

> 当前仓库是一个**源码 / 资源包**，不是 npm 包。请把资源文件复制到项目或 Skills 目录中使用。

## 快速开始

### 1. 安装为 AI Skill

把整个仓库目录复制到 Agent 能识别的 Skills 根目录：

```text
<skills-root>/
└── agent-motion-icons/
    ├── SKILL.md
    └── resources/
```

不要只复制 `SKILL.md`。Skill 会把 `resources/` 中的源码作为实现依据。

可以向 Agent 提出这样的请求：

```text
使用 agent-motion-icons Skill，为当前 React Agent 界面添加语义化动画状态。
根据项目已有的运行阶段建立映射，不要虚构后端事件；任务完成后移除活动动画。
```

### 2. 直接使用 React 组件

复制 React 资源：

```bash
mkdir -p src/components/agent-motion-icons
cp resources/react/* src/components/agent-motion-icons/
```

然后在组件中使用：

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
        ariaLabel="正在搜索项目文件"
      />
      <span>正在搜索项目文件</span>
    </div>
  );
}
```

突出显示的主状态可以使用更大尺寸：

```tsx
<AgentMotionIcon
  state="branch-plan"
  size={64}
  ariaLabel="正在规划执行步骤"
/>
```

### 3. 不使用 React，直接调用 Canvas 引擎

引擎可以独立导入：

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

直接使用引擎时，调用方需要自行管理 Canvas 尺寸、设备像素比、动画循环、页面可见性、无障碍和减弱动画逻辑。完整示例见 [`resources/examples/canvas-engine-example.ts`](resources/examples/canvas-engine-example.ts)。

## 可用动画状态

应选择最准确描述当前操作的状态，而不是为了让界面看起来动态而随机轮播。

| State | 含义 | 典型场景 |
|---|---|---|
| `radar-scan` | 搜索与检索 | Web 搜索、RAG、文件搜索、代码扫描 |
| `route-flow` | 路由与调度 | 工具路由、工作流切换、任务调度 |
| `focus-lock` | 聚焦与定位 | 缩小上下文、定位 Bug、选择目标 |
| `stream-merge` | 融合与汇总 | 多来源合并、RAG 融合、多 Agent 汇总 |
| `memory-stack` | 记忆与索引 | 记忆读写、索引更新、上下文持久化 |
| `agent-handoff` | 交接与转派 | 子 Agent 委派、所有权转移、远程执行 |
| `branch-plan` | 规划与分支 | 执行规划、决策树、并行分支 |
| `compose-lines` | 生成与编写 | 文本生成、摘要、流式回复 |
| `shape-shift` | 变换与格式化 | 构建产物、结构调整、格式转换 |
| `verify-shield` | 验证与审核 | 结果校验、Guardrail、质量检查 |
| `signal-wave` | 语音与信号 | 语音监听、音频处理、信号流接收 |
| `portal-link` | 连接与握手 | MCP、API、远程服务、会话连接 |

机器可读的完整目录位于 [`resources/metadata/icons.json`](resources/metadata/icons.json)。

## 运行状态映射

不要把任意后端字符串直接传给视觉组件。建议在 UI 边界建立显式映射：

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

如果运行时只有一个 `isRunning` 布尔值，就使用一个诚实的通用映射，不要假装前端知道更具体的执行阶段。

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

| 属性 | 默认值 | 说明 |
|---|---:|---|
| `state` | 必填 | 12 个语义动画状态之一 |
| `size` | `64` | Canvas 的逻辑宽高，单位为 CSS 像素 |
| `speed` | `1` | 动画速度倍率；负数会被限制为零 |
| `paused` | `false` | 暂停动画时间推进 |
| `theme` | `"auto"` | 浅色、深色或自动跟随操作系统 |
| `colors` | 内置配色 | 覆盖 `foreground`、`muted` 或 `accent` |
| `respectReducedMotion` | `true` | 用户要求减弱动画时显示代表性静态帧 |
| `ariaLabel` | 状态默认标签 | 提供更符合产品上下文的无障碍说明 |

组件还会透传 `className`、`style`、`data-*` 和 Canvas 事件等标准属性。

## 无障碍与性能

React 组件会：

- 使用 `role="img"` 渲染 Canvas；
- 提供默认标签，也支持上下文相关的 `ariaLabel`；
- 遵循 `prefers-reduced-motion`；
- 离开可视区域时暂停动画时间推进；
- 标签页隐藏时停止推进；
- 将设备像素比限制为 `2`；
- 组件卸载时清理动画帧、媒体查询监听器和观察器。

不要再在外层叠加永久 CSS 动画，否则会增加重复计算，并可能破坏减弱动画行为。

## Playground

直接在浏览器中打开：

```text
resources/examples/agent-motion-icons-playground.html
```

该页面包含：

- 全部 12 个动画；
- 当前状态大尺寸预览；
- 浅色和深色主题；
- 速度控制；
- 暂停和减弱动画控制；
- 无 CDN、无构建依赖。

### 使用 GitHub Pages 发布 HTML Playground

仓库已经准备好 Pages 入口文件 `docs/index.html`。在 GitHub 中：

1. 打开 **Settings → Pages**。
2. 在 Source 中选择 **Deploy from a branch**。
3. 选择 `main` 分支与 `/docs` 目录。
4. 将 README 中的 `YOUR_USERNAME` 替换成你的 GitHub 用户名。

完整交互式 Demo 地址将是：

```text
https://YOUR_USERNAME.github.io/agent-motion-icons-skill/
```

即使还没有启用 Pages，README 顶部的 GIF 动画仍然可以直接播放。

## 项目结构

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

## 设计规则

- 动画用于表达状态，不是装饰。
- 根据当前真实操作选择 Icon。
- 优先使用最具体的可用状态。
- 完成、失败、取消或空闲后停止活动动画。
- 工作结束后应使用明确的成功或错误反馈。
- 有确定百分比时应使用进度条。
- 在紧凑界面中让 Icon 辅助状态文本，不要喧宾夺主。
- 除非确实存在多个并发任务，否则不要为一次操作同时展示多个活动动画。

## 不适用场景

以下情况应使用更合适的组件：

- 装饰性的 Hero 动画；
- 通用页面切换；
- 有确定进度的上传和下载；
- 成功或错误确认；
- 图表和数据可视化；
- 普通非 AI 加载状态，并且 Spinner 更清晰时。

## 参与贡献

欢迎贡献：

- 具有明确 AI / 工作流语义的新状态；
- 渲染和生命周期优化；
- 无障碍修复；
- 其他框架的接入示例；
- 测试和视觉回归工具。

添加新状态时，应同步更新：

1. `resources/react/engine.ts`
2. `resources/metadata/icons.json`
3. `SKILL.md`
4. 离线 Playground
5. 中英文 README 的状态表

不要添加仅在外观上与现有状态略有不同、但没有新语义的动画。

## License

当前尚未选择开源协议。公开发布前建议添加 `LICENSE` 文件。如果希望允许广泛复用、保留署名且限制较少，可以考虑 MIT License。

## 说明

本项目采用“通过语义动画表达 Agent 活动”的通用设计思路。仓库内的 12 个动画状态与 Canvas 实现均为本项目原创，不用于复刻其他动画库的具体轨迹或图形作品。
