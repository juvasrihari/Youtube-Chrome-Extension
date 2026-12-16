# Distraction-Free YouTube Chrome Extension

A small Manifest V3 Chrome extension that lets you hide distracting YouTube page elements.

## Features
- Hide Shorts shelves and Shorts navigation links
- Hide recommended videos and the watch-page side panel
- Hide comments
- Hide the homepage video grid
- Hide Explore/trending navigation links
- Hide end-screen recommendations and cards
- Hide common promotional/merchandise/ad containers
- One-click Focus mode and individual settings
- Settings are saved with `chrome.storage.sync`
- Works with YouTube's single-page navigation

## Install in Chrome (Developer Mode)
1. Extract `distraction-free-youtube-extension.zip` to a normal folder.
2. Open Chrome and visit `chrome://extensions`.
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked**.
5. Select the extracted `distraction-free-youtube-extension` folder (the one containing `manifest.json`).
6. Open or refresh YouTube.
7. Click the extension puzzle-piece icon, pin **Distraction-Free YouTube**, and open its popup to configure settings.

## Notes
- No account login, external server, tracking, or network requests are used by this extension.
- Some YouTube page elements change their internal HTML/CSS selectors over time. If a particular element is not hidden after a YouTube update, refresh the page; selectors may need maintenance.
- This project does not block all advertisements or alter YouTube playback. It hides common page containers only.
- For best results, test each toggle on the relevant YouTube page type.
- To reset settings, open the extension popup and click **Reset defaults**.

## Project structure
```text
distraction-free-youtube-extension/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── content.js
└── README.md
```
