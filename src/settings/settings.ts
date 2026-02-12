export interface ExtensionSettings {
    enabled: boolean;
    triggerStatus: string;
    probability: number;
    animationSpeed: number;
    soundEnabled: boolean;
  }
  
  export function getSettings(): Promise<ExtensionSettings> {
    return new Promise(resolve => {
      chrome.storage.sync.get(null, data => {
        resolve(data as ExtensionSettings);
      });
    });
  }
  