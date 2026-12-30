# Permissions

## sidePanel

Opens the YouTube Clean settings panel beside the active tab when the user clicks the extension icon in the Chrome toolbar. The panel lets the user switch presets, toggle individual features, manage keyword and duration filters, and optionally submit feedback.

## storage

Saves the user's enabled features, selected preset (Light, Balanced, Maximum, or Custom), keyword and duration filter rules, and master on/off state locally in `chrome.storage.local`. Settings never leave the browser.

## content script

Two content scripts run exclusively on `*://*.youtube.com/*` at `document_start`:

- `content.js` (isolated world, with `content.css`) applies the user's CSS visibility rules, filters video cards by keyword, channel name, or duration, hides watched videos, disables hover previews, restores original video titles using public `youtube.com` oEmbed metadata, extends the Home feed when enabled, redirects Home to Subscriptions when enabled, and mounts the optional playback speed slider.
- `player.js` (MAIN world) integrates with YouTube's player APIs to apply the user's codec preference (Force H.264, Block 60 fps), Enhanced Bitrate preference, detected bandwidth setting, and original audio track selection.

Neither script runs on any site other than `youtube.com`.

## web accessible resources

Only `fonts/Manrope-VariableFont_wght.ttf` is exposed to `*://*.youtube.com/*` with `use_dynamic_url: true` so the in-player speed slider renders with the extension's typography. No scripts or user data are exposed to web pages.

## commands

Registers a single optional keyboard shortcut (`toggle-extension`, default `Ctrl+Shift+Y` / `Command+Shift+Y`) so the user can turn all active YouTube Clean rules on or off without opening the side panel.
