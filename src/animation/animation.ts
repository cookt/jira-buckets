import { ExtensionSettings } from "../settings/settings";
import { initPhysics } from "./physics";
import { renderFrame } from "./renderer";
import { playSound } from "./sound";

export function startAnimation(settings: ExtensionSettings) {
  const overlay = document.createElement("div");
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 999999;
  `;

  const canvas = document.createElement("canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  overlay.appendChild(canvas);

  document.body.appendChild(overlay);

  const ctx = canvas.getContext("2d")!;
  const state = initPhysics(canvas, settings);

  if (settings.soundEnabled) {
    playSound();
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    renderFrame(ctx, state);

    if (!state.done) {
      requestAnimationFrame(loop);
    } else {
      overlay.remove();
    }
  }

  loop();
}
