chrome.runtime.onMessage.addListener(async (message) => {
  if (message.type === 'resizeImage') {
    const dataUrl = message.dataUrl;
    const MAX_WIDTH = 800;
    const MAX_HEIGHT = 600;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Calculate the new dimensions to fit within MAX_WIDTH and MAX_HEIGHT
      if (width > MAX_WIDTH || height > MAX_HEIGHT) {
        const aspectRatio = width / height;
        if (width > height) {
          width = MAX_WIDTH;
          height = width / aspectRatio;
        } else {
          height = MAX_HEIGHT;
          width = height * aspectRatio;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const resizedDataUrl = canvas.toDataURL('image/png');

      chrome.runtime.sendMessage({ type: 'imageResized', resizedDataUrl: resizedDataUrl });
    };
    img.src = dataUrl;
  }
});
