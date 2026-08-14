export const AGENT_MOTION_STATES = [
  "radar-scan",
  "route-flow",
  "focus-lock",
  "stream-merge",
  "memory-stack",
  "agent-handoff",
  "branch-plan",
  "compose-lines",
  "shape-shift",
  "verify-shield",
  "signal-wave",
  "portal-link",
] as const;

export type AgentMotionState = (typeof AGENT_MOTION_STATES)[number];

export interface MotionPalette {
  foreground: string;
  muted: string;
  accent: string;
}

export interface MotionIconDefinition {
  state: AgentMotionState;
  label: string;
  use: string;
  description: string;
}

export const AGENT_MOTION_ICON_DEFINITIONS: readonly MotionIconDefinition[] = [
  {
    state: "radar-scan",
    label: "Radar Scan",
    use: "搜索 / 扫描",
    description: "旋转扫描束与目标脉冲，适合搜索、检索、代码扫描和 RAG 状态。",
  },
  {
    state: "route-flow",
    label: "Route Flow",
    use: "路由 / 调度",
    description: "数据包沿多节点路径移动，适合工具路由、任务调度和工作流执行。",
  },
  {
    state: "focus-lock",
    label: "Focus Lock",
    use: "聚焦 / 定位",
    description: "粒子向中心收敛并被四角框锁定，适合定位问题、选择目标和上下文聚焦。",
  },
  {
    state: "stream-merge",
    label: "Stream Merge",
    use: "融合 / 汇总",
    description: "三股信息流汇入单一输出，适合多来源合并、RAG 融合和多 Agent 汇总。",
  },
  {
    state: "memory-stack",
    label: "Memory Stack",
    use: "记忆 / 索引",
    description: "层叠存储块依次点亮，适合记忆写入、索引更新和上下文持久化。",
  },
  {
    state: "agent-handoff",
    label: "Agent Handoff",
    use: "交接 / 转派",
    description: "粒子在两个 Agent 集群之间传递，适合任务转派、子 Agent 交接和远程执行。",
  },
  {
    state: "branch-plan",
    label: "Branch Plan",
    use: "规划 / 分支",
    description: "执行路径在多个分支间选择并推进，适合规划、决策树和并行任务分叉。",
  },
  {
    state: "compose-lines",
    label: "Compose Lines",
    use: "生成 / 编写",
    description: "多行内容逐步生成并伴随光标，适合文本生成、摘要编写和回复流式输出。",
  },
  {
    state: "shape-shift",
    label: "Shape Shift",
    use: "变换 / 格式化",
    description: "几何轮廓在圆、菱形、方形和三角形之间平滑变换，适合格式化与产物构建。",
  },
  {
    state: "verify-shield",
    label: "Verify Shield",
    use: "验证 / 审核",
    description: "校验路径沿盾形轮廓运行并完成勾选，适合验证、Guardrail 和质量检查。",
  },
  {
    state: "signal-wave",
    label: "Signal Wave",
    use: "语音 / 信号",
    description: "具有包络的动态波形，适合语音输入、音频处理、连接质量和流式信号。",
  },
  {
    state: "portal-link",
    label: "Portal Link",
    use: "连接 / 建链",
    description: "多层旋转通道围绕中心建立连接，适合 MCP、API、远程服务和会话握手。",
  },
] as const;

const DEFAULT_PALETTE: MotionPalette = {
  foreground: "#171717",
  muted: "#7e7a74",
  accent: "#5665f5",
};

type Point = readonly [number, number];
type PaintKind = keyof MotionPalette;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mixPoint(a: Point, b: Point, t: number): [number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function pingPong(t: number): number {
  const value = t % 2;
  return value < 1 ? value : 2 - value;
}

function withPaint(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  kind: PaintKind,
  alpha: number,
  callback: () => void,
): void {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = palette[kind];
  ctx.strokeStyle = palette[kind];
  callback();
  ctx.restore();
}

function line(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  kind: PaintKind = "foreground",
  alpha = 1,
  width = 1,
): void {
  withPaint(ctx, palette, kind, alpha, () => {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });
}

function dot(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  x: number,
  y: number,
  radius = 1.2,
  kind: PaintKind = "foreground",
  alpha = 1,
): void {
  withPaint(ctx, palette, kind, alpha, () => {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, radius), 0, Math.PI * 2);
    ctx.fill();
  });
}

function ring(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  x: number,
  y: number,
  radius: number,
  kind: PaintKind = "foreground",
  alpha = 1,
  width = 1,
): void {
  withPaint(ctx, palette, kind, alpha, () => {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.arc(x, y, Math.max(0, radius), 0, Math.PI * 2);
    ctx.stroke();
  });
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  kind: PaintKind = "foreground",
  alpha = 1,
  strokeWidth = 1,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  withPaint(ctx, palette, kind, alpha, () => {
    ctx.beginPath();
    ctx.lineWidth = strokeWidth;
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.stroke();
  });
}

function cubicPoint(p0: Point, p1: Point, p2: Point, p3: Point, t: number): [number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

function polylinePoint(points: readonly Point[], t: number): [number, number] {
  const lengths: number[] = [];
  let total = 0;

  for (let index = 0; index < points.length - 1; index += 1) {
    const distance = Math.hypot(
      points[index + 1][0] - points[index][0],
      points[index + 1][1] - points[index][1],
    );
    lengths.push(distance);
    total += distance;
  }

  let target = clamp(t, 0, 1) * total;
  for (let index = 0; index < lengths.length; index += 1) {
    if (target <= lengths[index]) {
      return mixPoint(points[index], points[index + 1], target / lengths[index]);
    }
    target -= lengths[index];
  }

  const last = points[points.length - 1];
  return [last[0], last[1]];
}

function drawPolyline(
  ctx: CanvasRenderingContext2D,
  palette: MotionPalette,
  points: readonly Point[],
  kind: PaintKind,
  alpha: number,
  width: number,
): void {
  if (points.length < 2) return;
  withPaint(ctx, palette, kind, alpha, () => {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index][0], points[index][1]);
    }
    ctx.stroke();
  });
}

function shapePoint(type: number, u: number): [number, number] {
  const angle = u * Math.PI * 2;
  if (type === 0) return [Math.cos(angle), Math.sin(angle)];

  if (type === 1) {
    const vertices: readonly Point[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const scaled = u * 4;
    const index = Math.floor(scaled) % 4;
    return mixPoint(vertices[index], vertices[(index + 1) % 4], scaled - Math.floor(scaled));
  }

  if (type === 2) {
    const vertices: readonly Point[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const scaled = u * 4;
    const index = Math.floor(scaled) % 4;
    return mixPoint(vertices[index], vertices[(index + 1) % 4], scaled - Math.floor(scaled));
  }

  const vertices: readonly Point[] = [[0, -1], [0.9, 0.65], [-0.9, 0.65]];
  const scaled = u * 3;
  const index = Math.floor(scaled) % 3;
  return mixPoint(vertices[index], vertices[(index + 1) % 3], scaled - Math.floor(scaled));
}

function drawRadar(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const center = size / 2;
  const radius = size * 0.32;
  ring(ctx, palette, center, center, radius, "muted", 0.33, 0.75);
  ring(ctx, palette, center, center, radius * 0.55, "muted", 0.22, 0.65);
  line(ctx, palette, center - radius, center, center + radius, center, "muted", 0.15, 0.6);
  line(ctx, palette, center, center - radius, center, center + radius, "muted", 0.15, 0.6);

  const angle = t * 1.45;
  for (let index = 0; index < 11; index += 1) {
    const ray = angle - index * 0.055;
    line(
      ctx,
      palette,
      center,
      center,
      center + Math.cos(ray) * radius,
      center + Math.sin(ray) * radius,
      index < 2 ? "accent" : "foreground",
      0.55 * (1 - index / 11),
      0.8,
    );
  }

  const blips: readonly [number, number, number][] = [
    [-0.42, -0.2, 0.1],
    [0.46, 0.25, 1.1],
    [0.12, -0.52, 2],
  ];

  for (const [x, y, phase] of blips) {
    const pulse = (Math.sin(t * 2.2 + phase) + 1) / 2;
    ring(
      ctx,
      palette,
      center + x * radius,
      center + y * radius,
      2.2 + pulse * 2.6,
      "accent",
      0.28 * (1 - pulse),
      0.7,
    );
    dot(ctx, palette, center + x * radius, center + y * radius, 1.25 + pulse * 0.35, "accent", 0.75);
  }
}

function drawRoute(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const points: Point[] = [[7, 45], [19, 31], [31, 39], [43, 18], [57, 25]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );
  drawPolyline(ctx, palette, points, "muted", 0.34, 0.8 * scale);

  points.forEach((point, index) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + index);
    const endpoint = index === 0 || index === points.length - 1;
    ring(
      ctx,
      palette,
      point[0],
      point[1],
      (2.4 + pulse * 1.2) * scale,
      endpoint ? "accent" : "foreground",
      0.35,
      0.7 * scale,
    );
    dot(ctx, palette, point[0], point[1], 1.15 * scale, endpoint ? "accent" : "foreground", 0.8);
  });

  const progress = (t * 0.2) % 1;
  for (let index = 5; index >= 0; index -= 1) {
    const point = polylinePoint(points, (progress - index * 0.018 + 1) % 1);
    dot(
      ctx,
      palette,
      point[0],
      point[1],
      (1.9 - index * 0.18) * scale,
      "accent",
      0.75 * (1 - index / 7),
    );
  }
}

function drawFocus(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const center = size / 2;
  const scale = size / 64;
  const radius = (18 + Math.sin(t * 1.7) * 2.5) * scale;
  const length = 7 * scale;
  const alpha = 0.72;

  line(ctx, palette, center - radius, center - radius, center - radius + length, center - radius, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center - radius, center - radius, center - radius, center - radius + length, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center + radius, center - radius, center + radius - length, center - radius, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center + radius, center - radius, center + radius, center - radius + length, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center - radius, center + radius, center - radius + length, center + radius, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center - radius, center + radius, center - radius, center + radius - length, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center + radius, center + radius, center + radius - length, center + radius, "foreground", alpha, 1.2 * scale);
  line(ctx, palette, center + radius, center + radius, center + radius, center + radius - length, "foreground", alpha, 1.2 * scale);

  for (let index = 0; index < 18; index += 1) {
    const phase = (t * 0.42 + index / 18) % 1;
    const angle = index * 2.399 + t * 0.15;
    const particleRadius = lerp(28, 2.5, smooth(phase)) * scale;
    dot(
      ctx,
      palette,
      center + Math.cos(angle) * particleRadius,
      center + Math.sin(angle) * particleRadius,
      (1.2 - phase * 0.2) * scale,
      phase > 0.72 ? "accent" : "foreground",
      0.22 + phase * 0.68,
    );
  }

  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  ring(ctx, palette, center, center, (3.5 + pulse * 2.2) * scale, "accent", 0.28 * (1 - pulse), 0.8 * scale);
  dot(ctx, palette, center, center, 1.45 * scale, "accent", 0.9);
}

function drawMerge(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const starts: Point[] = [[6, 16], [6, 32], [6, 48]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );
  const merge: Point = [39 * scale, 32 * scale];
  const output: Point = [58 * scale, 32 * scale];

  starts.forEach((start, streamIndex) => {
    withPaint(ctx, palette, "muted", 0.34, () => {
      ctx.beginPath();
      ctx.lineWidth = 0.8 * scale;
      ctx.moveTo(start[0], start[1]);
      ctx.bezierCurveTo(20 * scale, start[1], 25 * scale, merge[1], merge[0], merge[1]);
      ctx.stroke();
    });

    const progress = (t * 0.28 + streamIndex * 0.27) % 1;
    for (let index = 4; index >= 0; index -= 1) {
      const value = clamp(progress - index * 0.035, 0, 1);
      const point = cubicPoint(start, [20 * scale, start[1]], [25 * scale, merge[1]], merge, value);
      dot(
        ctx,
        palette,
        point[0],
        point[1],
        (1.65 - index * 0.18) * scale,
        streamIndex === 1 ? "accent" : "foreground",
        0.7 * (1 - index / 6),
      );
    }
  });

  line(ctx, palette, merge[0], merge[1], output[0], output[1], "muted", 0.4, 0.9 * scale);
  ring(ctx, palette, merge[0], merge[1], 3.3 * scale, "accent", 0.38, 0.8 * scale);
  dot(ctx, palette, merge[0], merge[1], 1.3 * scale, "accent", 0.85);

  const progress = (t * 0.42) % 1;
  for (let index = 4; index >= 0; index -= 1) {
    const x = lerp(merge[0], output[0], clamp(progress - index * 0.05, 0, 1));
    dot(
      ctx,
      palette,
      x,
      output[1],
      (1.8 - index * 0.19) * scale,
      "accent",
      0.75 * (1 - index / 6),
    );
  }
}

function drawMemory(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  for (let index = 0; index < 4; index += 1) {
    const y = (12 + index * 12) * scale;
    const shift = Math.sin(t * 1.4 + index * 0.75) * 1.5 * scale;
    const x = (11 + index * 1.8) * scale + shift;
    const width = (42 - index * 3.6) * scale;
    roundedRect(
      ctx,
      palette,
      x,
      y,
      width,
      7 * scale,
      2.3 * scale,
      index === 0 ? "accent" : "foreground",
      index === 0 ? 0.55 : 0.32,
      0.85 * scale,
    );

    const progress = (t * 0.3 + index * 0.19) % 1;
    const scanX = x + 4 * scale + progress * (width - 8 * scale);
    line(ctx, palette, scanX - 5 * scale, y + 3.5 * scale, scanX + 5 * scale, y + 3.5 * scale, "accent", 0.65, 1.15 * scale);
  }

  const activeLayer = Math.floor(t * 1.2) % 4;
  dot(ctx, palette, 51 * scale, (15.5 + activeLayer * 12) * scale, 1.6 * scale, "accent", 0.9);
}

function drawHandoff(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const centers: readonly Point[] = [[18 * scale, 32 * scale], [46 * scale, 32 * scale]];

  centers.forEach((center, cluster) => {
    for (let index = 0; index < 11; index += 1) {
      const angle = index / 11 * Math.PI * 2 + t * (cluster ? -0.55 : 0.55);
      const wobble = 7.2 + Math.sin(t * 1.8 + index) * 1.4;
      dot(
        ctx,
        palette,
        center[0] + Math.cos(angle) * wobble * scale,
        center[1] + Math.sin(angle) * wobble * scale,
        1.05 * scale,
        cluster ? "accent" : "foreground",
        0.35 + 0.45 * (index / 11),
      );
    }
    ring(ctx, palette, center[0], center[1], 3.2 * scale, cluster ? "accent" : "foreground", 0.28, 0.7 * scale);
  });

  line(ctx, palette, centers[0][0] + 9 * scale, 32 * scale, centers[1][0] - 9 * scale, 32 * scale, "muted", 0.23, 0.7 * scale);

  const progress = pingPong(t * 0.36);
  for (let index = 5; index >= 0; index -= 1) {
    const value = clamp(progress - index * 0.045 * (progress < 0.5 ? 1 : -1), 0, 1);
    const x = lerp(centers[0][0] + 8 * scale, centers[1][0] - 8 * scale, value);
    const y = 32 * scale - Math.sin(value * Math.PI) * 6 * scale;
    dot(
      ctx,
      palette,
      x,
      y,
      (1.75 - index * 0.16) * scale,
      "accent",
      0.76 * (1 - index / 7),
    );
  }
}

function drawBranch(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const root: Point = [7 * scale, 32 * scale];
  const trunk: Point = [23 * scale, 32 * scale];
  const middle: Point[] = [[40, 15], [40, 32], [40, 49]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );
  const ends: Point[] = [[57, 11], [57, 32], [57, 53]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );

  line(ctx, palette, root[0], root[1], trunk[0], trunk[1], "muted", 0.35, 0.8 * scale);
  middle.forEach((point, index) => {
    line(ctx, palette, trunk[0], trunk[1], point[0], point[1], "muted", 0.28, 0.75 * scale);
    line(ctx, palette, point[0], point[1], ends[index][0], ends[index][1], "muted", 0.28, 0.75 * scale);
  });

  const branch = Math.floor(t * 0.55) % 3;
  const path: readonly Point[] = [root, trunk, middle[branch], ends[branch]];
  drawPolyline(ctx, palette, path, "accent", 0.55, 1.15 * scale);
  const point = polylinePoint(path, (t * 0.42) % 1);

  const nodes: readonly Point[] = [root, trunk, ...middle, ...ends];
  nodes.forEach((node) => {
    const active = node === root || node === trunk || node === middle[branch] || node === ends[branch];
    dot(ctx, palette, node[0], node[1], (active ? 1.55 : 1.15) * scale, active ? "accent" : "foreground", active ? 0.85 : 0.38);
  });
  ring(ctx, palette, point[0], point[1], 2.6 * scale, "accent", 0.4, 0.7 * scale);
}

function drawCompose(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const lines: readonly [number, number, number][] = [
    [10, 17, 42],
    [10, 26, 31],
    [10, 35, 44],
    [10, 44, 35],
    [10, 53, 26],
  ];

  const cycle = (t * 0.68) % lines.length;
  const active = Math.floor(cycle);
  const progress = cycle - active;

  lines.forEach(([x, y, length], index) => {
    line(ctx, palette, x * scale, y * scale, (x + length) * scale, y * scale, "muted", 0.18, 1.25 * scale);

    let filled = 0;
    if (index < active) filled = 1;
    else if (index === active) filled = smooth(progress);

    if (filled > 0) {
      line(
        ctx,
        palette,
        x * scale,
        y * scale,
        (x + length * filled) * scale,
        y * scale,
        index === active ? "accent" : "foreground",
        index === active ? 0.78 : 0.5,
        1.5 * scale,
      );
    }
  });

  const [x, y, length] = lines[active];
  const cursorX = (x + length * smooth(progress)) * scale;
  line(
    ctx,
    palette,
    cursorX,
    (y - 3) * scale,
    cursorX,
    (y + 3) * scale,
    "accent",
    0.45 + 0.45 * (Math.sin(t * 7) > 0 ? 1 : 0),
    0.9 * scale,
  );

  for (let index = 0; index < 7; index += 1) {
    const particle = (t * 0.25 + index / 7) % 1;
    dot(
      ctx,
      palette,
      lerp(53, 60, particle) * scale,
      lerp(12, 52, particle) * scale,
      1 * scale,
      "foreground",
      0.1 + 0.35 * (1 - particle),
    );
  }
}

function drawTransform(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const center = size / 2;
  const radius = size * 0.29;
  const phase = (t * 0.34) % 4;
  const fromType = Math.floor(phase);
  const toType = (fromType + 1) % 4;
  const blend = smooth(phase - fromType);
  const rotation = t * 0.18;
  const points: Point[] = [];

  for (let index = 0; index < 36; index += 1) {
    const u = index / 36;
    const from = shapePoint(fromType, u);
    const to = shapePoint(toType, u);
    const x = lerp(from[0], to[0], blend);
    const y = lerp(from[1], to[1], blend);
    const rotatedX = x * Math.cos(rotation) - y * Math.sin(rotation);
    const rotatedY = x * Math.sin(rotation) + y * Math.cos(rotation);
    points.push([center + rotatedX * radius, center + rotatedY * radius]);
  }

  drawPolyline(ctx, palette, [...points, points[0]], "muted", 0.28, 0.65);
  points.forEach((point, index) => {
    const pulse = 0.65 + 0.35 * Math.sin(t * 2 + index * 0.35);
    dot(
      ctx,
      palette,
      point[0],
      point[1],
      1 + pulse * 0.35,
      index % 9 === 0 ? "accent" : "foreground",
      0.35 + pulse * 0.35,
    );
  });

  const marker = points[Math.floor((t * 7) % points.length)];
  ring(ctx, palette, marker[0], marker[1], 2.5, "accent", 0.4, 0.7);
}

function drawVerify(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const shield: Point[] = [[32, 7], [51, 15], [48, 38], [32, 56], [16, 38], [13, 15], [32, 7]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );
  drawPolyline(ctx, palette, shield, "muted", 0.32, 0.85 * scale);

  const progress = (t * 0.2) % 1;
  for (let index = 5; index >= 0; index -= 1) {
    const point = polylinePoint(shield, (progress - index * 0.018 + 1) % 1);
    dot(
      ctx,
      palette,
      point[0],
      point[1],
      (1.65 - index * 0.15) * scale,
      "accent",
      0.76 * (1 - index / 7),
    );
  }

  const check: Point[] = [[22, 32], [29, 40], [43, 23]].map(
    ([x, y]) => [x * scale, y * scale] as Point,
  );
  const cycle = (t * 0.55) % 1;
  const first = clamp(cycle * 2.2, 0, 1);
  const second = clamp((cycle - 0.45) * 1.8, 0, 1);

  line(
    ctx,
    palette,
    check[0][0],
    check[0][1],
    lerp(check[0][0], check[1][0], first),
    lerp(check[0][1], check[1][1], first),
    "foreground",
    0.65,
    1.55 * scale,
  );

  if (second > 0) {
    line(
      ctx,
      palette,
      check[1][0],
      check[1][1],
      lerp(check[1][0], check[2][0], second),
      lerp(check[1][1], check[2][1], second),
      "accent",
      0.85,
      1.65 * scale,
    );
  }

  if (second > 0.85) {
    ring(ctx, palette, 32 * scale, 32 * scale, (6 + (second - 0.85) * 30) * scale, "accent", 0.18 * (1 - second), 0.7 * scale);
  }
}

function drawSignal(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const scale = size / 64;
  const points: Point[] = [];
  const count = 25;

  for (let index = 0; index < count; index += 1) {
    const u = index / (count - 1);
    const x = lerp(6, 58, u) * scale;
    const envelope = Math.sin(u * Math.PI);
    const y = (
      32
      + Math.sin(t * 4.2 - u * 10) * 9 * envelope
      + Math.sin(t * 2 + u * 24) * 2.2 * envelope
    ) * scale;
    points.push([x, y]);
  }

  drawPolyline(ctx, palette, points, "muted", 0.3, 0.75 * scale);
  points.forEach((point, index) => {
    const active = (index + Math.floor(t * 9)) % 7 === 0;
    dot(
      ctx,
      palette,
      point[0],
      point[1],
      (active ? 1.65 : 1.05) * scale,
      active ? "accent" : "foreground",
      active ? 0.85 : 0.42,
    );
  });

  const pulse = (t * 0.9) % 1;
  ring(ctx, palette, 8 * scale, 32 * scale, (2 + pulse * 8) * scale, "accent", 0.22 * (1 - pulse), 0.7 * scale);
}

function drawPortal(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  palette: MotionPalette,
): void {
  const center = size / 2;
  const scale = size / 64;
  const ellipses = [
    { rx: 21, ry: 8, rotation: t * 0.85, alpha: 0.42 },
    { rx: 18, ry: 12, rotation: -t * 0.62 + 1.2, alpha: 0.34 },
    { rx: 14, ry: 17, rotation: t * 0.45 + 2.2, alpha: 0.28 },
  ] as const;

  ellipses.forEach((ellipse, ellipseIndex) => {
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(ellipse.rotation);
    withPaint(ctx, palette, ellipseIndex === 0 ? "accent" : "foreground", ellipse.alpha, () => {
      ctx.beginPath();
      ctx.lineWidth = 0.8 * scale;
      ctx.ellipse(0, 0, ellipse.rx * scale, ellipse.ry * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    for (let index = 0; index < 9; index += 1) {
      const angle = index / 9 * Math.PI * 2 + t * (ellipseIndex % 2 ? -0.9 : 0.9);
      dot(
        ctx,
        palette,
        Math.cos(angle) * ellipse.rx * scale,
        Math.sin(angle) * ellipse.ry * scale,
        1 * scale,
        ellipseIndex === 0 ? "accent" : "foreground",
        0.28 + 0.5 * (index / 9),
      );
    }
    ctx.restore();
  });

  const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
  ring(ctx, palette, center, center, (4 + pulse * 2) * scale, "accent", 0.38, 0.8 * scale);
  dot(ctx, palette, center, center, 1.5 * scale, "accent", 0.9);
}

const DRAWERS: Record<AgentMotionState, (
  ctx: CanvasRenderingContext2D,
  size: number,
  timeSeconds: number,
  palette: MotionPalette,
) => void> = {
  "radar-scan": drawRadar,
  "route-flow": drawRoute,
  "focus-lock": drawFocus,
  "stream-merge": drawMerge,
  "memory-stack": drawMemory,
  "agent-handoff": drawHandoff,
  "branch-plan": drawBranch,
  "compose-lines": drawCompose,
  "shape-shift": drawTransform,
  "verify-shield": drawVerify,
  "signal-wave": drawSignal,
  "portal-link": drawPortal,
};

export function drawAgentMotionIcon(
  ctx: CanvasRenderingContext2D,
  state: AgentMotionState,
  size: number,
  timeSeconds: number,
  palette: Partial<MotionPalette> = {},
): void {
  const resolvedPalette: MotionPalette = { ...DEFAULT_PALETTE, ...palette };
  ctx.clearRect(0, 0, size, size);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  DRAWERS[state](ctx, size, timeSeconds, resolvedPalette);
}

export function getAgentMotionIconDefinition(state: AgentMotionState): MotionIconDefinition {
  const definition = AGENT_MOTION_ICON_DEFINITIONS.find((item) => item.state === state);
  if (!definition) {
    throw new Error(`Unsupported AgentMotionState: ${state}`);
  }
  return definition;
}
