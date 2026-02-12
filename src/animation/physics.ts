import { ExtensionSettings } from "../settings/settings";

export interface AnimationState {
  ball: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
  };
  gravity: number;
  hoop: {
    x: number;
    y: number;
  };
  done: boolean;
}

export function initPhysics(
  canvas: HTMLCanvasElement,
  settings: ExtensionSettings
): AnimationState {
  return {
    ball: {
      x: 100,
      y: canvas.height - 100,
      vx: 8 * settings.animationSpeed,
      vy: -20 * settings.animationSpeed,
      radius: 20
    },
    gravity: 0.8,
    hoop: {
      x: canvas.width - 200,
      y: canvas.height - 250
    },
    done: false
  };
}
