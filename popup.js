document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('capture').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'capture' });
  });

  chrome.runtime.onMessage.addListener(async (message) => {
    if (message.type === 'screenshot-captured') {
      const dataUrl = message.dataUrl;
      try {
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        await navigator.clipboard.write([
          new ClipboardItem({
            [blob.type]: blob,
          }),
        ]);
        console.log('Popup: Image copied to clipboard.');
        chrome.runtime.sendMessage({ action: 'create-obsidian-note' });
      } catch (error) {
        console.error('Popup: Failed to copy image to clipboard:', error);
        // Optionally, inform the user that copying failed
      }
    }
  });
});
