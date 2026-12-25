chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "YSL_BRIDGE_PING") {
    sendResponse({ ok: true, bridge: "YSL CapCut Web Bridge", version: "0.3.0" });
    return;
  }

  if (message?.type === "YSL_INSPECT_ACTIVE_TAB") {
    chrome.tabs.query({ active: true, lastFocusedWindow: true }, async ([tab]) => {
      if (!tab?.id || !/^https:\/\/(www\.)?capcut\.com\//.test(tab.url || "")) {
        sendResponse({ ok: false, error: "Open a CapCut Web tab first." });
        return;
      }
      try {
        const result = await chrome.tabs.sendMessage(tab.id, { type: "YSL_INSPECT_PAGE" });
        sendResponse(result);
      } catch {
        sendResponse({ ok: false, error: "The CapCut page is not ready. Refresh it and try again." });
      }
    });
    return true;
  }
});