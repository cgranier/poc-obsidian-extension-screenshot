# GEMINI.md

## Project Overview

This project is a Chrome extension called "Obsidian Screenshot". Its main purpose is to capture the visible part of the current tab and copy it to the user's clipboard, then create a new note in a pre-configured Obsidian vault.

The extension creates a new note with the title of the webpage, its URL, and a placeholder where the user can paste the screenshot. The communication with Obsidian is handled using the `obsidian://` custom URI scheme.

The project consists of:
- A popup (`popup.html` and `popup.js`) that provides the user interface with a capture button. The `popup.js` script also handles copying the captured screenshot to the user's clipboard.
- A background service worker (`background.js`) that listens for the capture action, takes the screenshot, and then instructs the popup to handle the clipboard operation. After the clipboard operation, it triggers the Obsidian URI to create the note.
- An offscreen document (`offscreen.html` and `offscreen.js`) for image resizing, although this feature is not currently implemented in the main workflow and is not used for clipboard operations.
- A `manifest.json` file that defines the extension's properties, permissions, and components.

## Building and Running

This project does not require a build process. To run the extension, follow these steps:

1.  Open Google Chrome and navigate to `chrome://extensions`.
2.  Enable the "Developer mode" toggle, usually located in the top-right corner.
3.  Click on the "Load unpacked" button.
4.  Select the directory containing the project files.

Once loaded, the extension will be active, and you can use it by clicking on its icon in the Chrome toolbar.

## Development Conventions

The project follows standard web development practices for Chrome extensions.

- **Communication:** Communication between the different parts of the extension (popup and background script) is handled through the `chrome.runtime.onMessage` and `chrome.runtime.sendMessage` APIs. The background script captures the image and sends it to the popup for clipboard handling, and the popup then signals the background script to create the Obsidian note.
- **Permissions:** The `manifest.json` file declares the necessary permissions: `activeTab` to access the current tab, `scripting` for future scripting needs, `offscreen` for using offscreen documents, and `downloads`.
- **Code Style:** The code is written in plain JavaScript, with a focus on asynchronous operations using `async/await` and callbacks.
- **Dependencies:** The project has no external dependencies.
