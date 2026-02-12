import { DEFAULT_SETTINGS } from "../shared/constants";

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(null, (existing) => {
    if (Object.keys(existing).length === 0) {
      chrome.storage.sync.set(DEFAULT_SETTINGS);
    }
  });
});

// Optional: future-proof messaging
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "GET_SETTINGS") {
    chrome.storage.sync.get(null, (settings) => {
      sendResponse(settings);
    });
    return true;
  }
});
