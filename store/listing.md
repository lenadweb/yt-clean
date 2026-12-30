# Chrome Web Store Listing

The localized name and short description come from `appName` and
`appDescription` in `src/_locales/<locale>/messages.json`. Update each
locale's long description in the Chrome Web Store Developer Dashboard using
the corresponding `store/<locale>/description.md`.

## Name

YouTube Clean: Hide Shorts, Recommendations, Comments & Auto-Dub

## Short Description

Distraction-free YouTube: hide Shorts, recommendations, comments, AI & watched videos. Stop auto-dub, filter feeds & force H.264.

## Full Description

See [en/description.md](./en/description.md) for the default English description, and `store/<locale>/description.md` for all 55 supported Chrome Web Store locales. Run `node scripts/validateStoreLocales.js` to verify character limits and formatting across all locales.

## Category

Productivity

## Language

English

## Single Purpose

Customize the YouTube desktop interface by hiding selected page elements, filtering video cards by keyword or duration, restoring original titles and audio tracks, and adding playback speed and codec controls from a browser side panel.

## Justification Summary

The extension uses `sidePanel` to open its settings interface from the toolbar icon and `storage` to save the user's preferences and presets locally in the browser. Content scripts run only on `youtube.com` to apply the user's visibility, filter, and playback settings. See [permissions.md](./permissions.md) for details.
