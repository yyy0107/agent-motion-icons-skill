import {
  type CSSProperties,
  type CanvasHTMLAttributes,
  useEffect,
  useMemo,
  useRef,
} from "react";
import {
  drawAgentMotionIcon,
  getAgentMotionIconDefinition,
  type AgentMotionState,
  type MotionPalette,
} from "./engine";

export type AgentMotionTheme = "auto" | "light" | "dark";

export interface AgentMotionIconProps
  extends Omit<CanvasHTMLAttributes<HTMLCanvasElement>, "children" | "height" | "width"> {
  state: AgentMotionState;
  size?: number;
  speed?: number;
  paused?: boolean;
  theme?: AgentMotionTheme;
  colors?: Partial<MotionPalette>;
  respectReducedMotion?: boolean;
  ariaLabel?: string;
}

const LIGHT_PALETTE: MotionPalette = {
  foreground: "#171717",
  muted: "#7e7a74",
  accent: "#5665f5",
};

const DARK_PALETTE: MotionPalette = {
  foreground: "#f4f3ef",
  muted: "#918f89",
  accent: "#93a0ff",
};

function prefersDarkTheme(): boolean {
  return typeof window !== "undefined"
    && window.matchMedia?.("(prefers-color-scheme: dark)").matches === true;
}

export function AgentMotionIcon({
  state,
  size = 64,
  speed = 1,
  paused = false,
  theme = "auto",
  colors,
  respectReducedMotion = true,
  ariaLabel,
  style,
  ...canvasProps
}: AgentMotionIconProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const definition = useMemo(() => getAgentMotionIconDefinition(state), [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * devicePixelRatio);
    canvas.height = Math.round(size * devicePixelRatio);
    context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

    const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
    const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    let offscreen = false;
    let frameId = 0;
    let elapsed = 0;
    let last = performance.now();

    const resolvePalette = (): MotionPalette => {
      const dark = theme === "dark" || (theme === "auto" && darkMedia.matches);
      return {
        ...(dark ? DARK_PALETTE : LIGHT_PALETTE),
        ...colors,
      };
    };

    const drawStaticFrame = () => {
      drawAgentMotionIcon(context, state, size, 1.15, resolvePalette());
    };

    const render = (now: number) => {
      const delta = Math.min(50, now - last);
      last = now;

      const reduced = respectReducedMotion && reducedMedia.matches;
      const shouldAnimate = !paused && !offscreen && !document.hidden && !reduced;
      if (shouldAnimate) elapsed += delta * Math.max(0, speed);

      drawAgentMotionIcon(
        context,
        state,
        size,
        reduced ? 1.15 : elapsed / 1000,
        resolvePalette(),
      );
      frameId = window.requestAnimationFrame(render);
    };

    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          offscreen = !entry.isIntersecting;
          last = performance.now();
        })
      : null;

    observer?.observe(canvas);
    darkMedia.addEventListener?.("change", drawStaticFrame);
    reducedMedia.addEventListener?.("change", drawStaticFrame);
    document.addEventListener("visibilitychange", drawStaticFrame);

    drawStaticFrame();
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      darkMedia.removeEventListener?.("change", drawStaticFrame);
      reducedMedia.removeEventListener?.("change", drawStaticFrame);
      document.removeEventListener("visibilitychange", drawStaticFrame);
    };
  }, [colors, paused, respectReducedMotion, size, speed, state, theme]);

  const mergedStyle: CSSProperties = {
    display: "block",
    width: size,
    height: size,
    ...style,
  };

  return (
    <canvas
      {...canvasProps}
      ref={canvasRef}
      role={canvasProps.role ?? "img"}
      aria-label={ariaLabel ?? canvasProps["aria-label"] ?? `${definition.label}：${definition.use}`}
      style={mergedStyle}
    />
  );
}
