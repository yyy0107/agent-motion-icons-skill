import { drawAgentMotionIcon } from "../react/engine";

const canvas = document.querySelector<HTMLCanvasElement>("#agent-motion")!;
const context = canvas.getContext("2d")!;
const size = 64;
const dpr = Math.min(window.devicePixelRatio || 1, 2);

canvas.width = size * dpr;
canvas.height = size * dpr;
canvas.style.width = `${size}px`;
canvas.style.height = `${size}px`;
context.setTransform(dpr, 0, 0, dpr, 0, 0);

let frameId = 0;
function render(now: number) {
  drawAgentMotionIcon(context, "portal-link", size, now / 1000, {
    foreground: "#171717",
    muted: "#7e7a74",
    accent: "#5665f5",
  });
  frameId = requestAnimationFrame(render);
}

frameId = requestAnimationFrame(render);

export function stopAgentMotionIcon() {
  cancelAnimationFrame(frameId);
}
