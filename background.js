chrome.runtime.onMessage.addListener(async (request, sender, sendResponse) => {
  if (request.action === "capture") {
    chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
      chrome.runtime.sendMessage({ type: 'screenshot-captured', dataUrl });
    });
  } else if (request.action === "create-obsidian-note") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      const vault = "_NOTES";
      const filename = "Proof of Concept.md";
      const title = tab.title;
      const url = tab.url;

      const content = `# ${title}\n\n[${url}](${url})\n\n<!-- Paste your screenshot here -->`;

      const obsidianURI = `obsidian://new?vault=${encodeURIComponent(vault)}&file=${encodeURIComponent(filename)}&content=${encodeURIComponent(content)}`;

      chrome.tabs.create({ url: obsidianURI });
    });
  }
});

// Keep offscreen document setup for other potential uses (e.g., resizing), but not for clipboard.
let offscreenCreating;
async function setupOffscreenDocument(path) {
  const offscreenUrl = chrome.runtime.getURL(path);
  const existingContexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT'],
    documentUrls: [offscreenUrl],
  });

  if (existingContexts.length === 0) {
    if (offscreenCreating) {
      await offscreenCreating;
    } else {
      offscreenCreating = chrome.offscreen.createDocument({
        url: path,
        reasons: ['BLOBS'], // Revert to BLOBS as clipboard is no longer handled here
        justification: 'Resizing images for Obsidian notes',
      });
      await offscreenCreating;
      offscreenCreating = null;
    }
  }
}