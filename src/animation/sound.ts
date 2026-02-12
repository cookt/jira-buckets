export function playSound() {
    try {
      const audio = new Audio(
        chrome.runtime.getURL("assets/swish.mp3")
      );
  
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch (e) {
      console.warn("Sound playback failed", e);
    }
  }
  