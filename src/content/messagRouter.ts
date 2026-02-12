import { getSettings } from "../src/settings/settings";
import { startAnimation } from "../src/animation/engine";

export function setupMessageListener() {
  window.addEventListener("message", async (event) => {
    if (event.source !== window) return;
    if (event.data?.source !== "jira-slam-dunk") return;

    const settings = await getSettings();

    if (!settings.enabled) return;
    if (event.data.status !== settings.triggerStatus) return;
    if (Math.random() > settings.probability) return;

    startAnimation(settings);
  });
}
