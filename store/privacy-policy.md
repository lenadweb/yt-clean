# Privacy Policy: YouTube Clean

**Last updated:** 27 November 2026

YouTube Clean is a free, open source browser extension that lets you hide unwanted YouTube interface elements, filter videos, and customize playback. There is no account, no sign up, and no automatic usage tracking.

## What we never collect

- Your browsing history, watched videos, subscriptions, or search queries.
- Your YouTube account details, name, email address, or personal identifiers.
- Your extension settings, keyword filter lists, or presets.
- Automatic analytics events, session recordings, clicks, or keystrokes.

We do not sell, rent, or share user data with third parties, and we do not use any data for advertising.

## What stays on your device

All of your settings, presets, keyword filters, duration limits, and toggle states are stored locally in your browser using `chrome.storage.local`. Removing the extension deletes all stored settings.

## Requests made to YouTube

If you enable **Show original titles**, the extension requests public video metadata from `youtube.com` (oEmbed) to retrieve the author's original title. These requests go directly to `youtube.com` with no third-party server in between.

## Optional manual feedback

YouTube Clean includes a **Report / Suggest** form in the side panel. Nothing is ever sent automatically.

Only when you write a message and click **Send**, the extension sends your message text, feedback type (problem or feature request), and extension version to the developer via PostHog (EU ingestion host, with person profiles and GeoIP enrichment disabled). A new random identifier is generated per submission. Your browsing history, YouTube account details, and extension settings are never attached. Like any web request, PostHog receives the sender's IP address at the network transport layer. Do not include sensitive personal information in feedback messages.

## Open source

The full source code is publicly available for inspection at https://github.com/lenadweb/yt-clean.

## Children

The extension is not directed at children and does not knowingly collect personal information from anyone.

## Changes

If this policy changes in a meaningful way, the date above is updated.
