# Agent Motion Icons Resource Guide

这个目录包含 Skill 可以直接复制或引用的动画资源。

## 目录

```text
resources/
├── react/
│   ├── AgentMotionIcon.tsx
│   ├── engine.ts
│   └── index.ts
├── examples/
│   ├── agent-motion-icons-playground.html
│   ├── AgentStatusExample.tsx
│   ├── runtime-state-map.ts
│   └── canvas-engine-example.ts
├── metadata/
│   └── icons.json
└── docs/
    └── RESOURCE_GUIDE.md
```

## React 项目接入

把 `resources/react/` 中的三个文件一起复制到目标项目，例如：

```text
src/components/agent-motion-icons/
├── AgentMotionIcon.tsx
├── engine.ts
└── index.ts
```

使用示例：

```tsx
import { AgentMotionIcon } from "@/components/agent-motion-icons";

<AgentMotionIcon
  state="radar-scan"
  size={20}
  theme="auto"
  speed={1}
  ariaLabel="正在搜索项目文件"
/>
```

## 离线查看

直接用浏览器打开：

```text
resources/examples/agent-motion-icons-playground.html
```

它不依赖 CDN，不需要安装 npm 包。

## 资源约束

- `AgentMotionIcon.tsx` 依赖同目录的 `engine.ts`。
- React 组件需要 React 18+。
- 动画应与真实 Agent 状态绑定，不能在生产 UI 中随机轮播。
- 完成、错误、取消后应换成明确的静态状态反馈。
- 默认保留 `prefers-reduced-motion`、离屏暂停、页面隐藏暂停与 DPR 限制。
