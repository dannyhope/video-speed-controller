# Video Speed Controller — Product Spec

> Living document. Update whenever behaviour changes. Last updated: 2026-12-01.
>
> Includes BDD scenarios below; unit tests in `tests/unit/` are derived from them.
>
> **This file is the source of truth for how the extension should work.** If code, README, or store listing copy disagree with this spec, update them to match this document.

---

## Purpose

Video Speed Controller is a browser extension (Chrome, Firefox, Safari via App Store wrapper) that lets people change HTML5 video playback speed on any website using keyboard shortcuts and a Speed preferences link on the player.

Supported browsers, builds, and store paths: [`browser-support.md`](./browser-support.md).

---

## Surfaces

| Surface | Role |
|---------|------|
| Any page with `<video>` (or YouTube embeds) | Content script: shortcuts, overlay, Speed preferences |
| Extension popup (`popup.html`) | Settings on Firefox and Safari |
| Chrome side panel (`popup.html`) | Settings on Chrome (also available from toolbar popup) |

---

## Core behaviour

### Local development address

- The preferred local hostname is `video-speed-controller.local`, recorded in the root `.local-domain` file.
- `npm run dev` serves the repository from `127.0.0.1:5237` using Python’s static server and checks the hostname first. Bombay’s shared port-80 proxy routes `video-speed-controller.local` to port `5237`; no project-local proxy is created.

### Speed control

- Cycle through a configurable list of playback rates (default includes 0.05×–16×, with **1×** always available and non-removable in settings).
- Default shortcuts:
  - **Speed up:** `d`
  - **Slow down:** `a`
  - **Reset / toggle normal:** `s`
- Shortcuts may be comma-separated (multiple keys per action).
- Shortcuts are ignored while focus is in an `INPUT` or `TEXTAREA`.
- Changing speed shows a brief centred overlay (`Normal speed` or `N×`).

### On-screen controls

- When a playing video (or supported YouTube embed) is present and `showSpeedButtons` is on: show a **Speed preferences** link near the top-left of the video. Speed, skip silence, and shortcut help are not on-video buttons — use the keyboard (`d` / `a` / `s`, `?` for help) and the settings panel.
- The link is at least 40px tall, styled as underlined text (not a row of icon buttons).
- It appears on hover over the video; stays visible while the pointer is over the video or the link; fade after leaving. Keyboard-triggered appearance still hides after about 2 seconds if the pointer is not over the video.
- Press `?` to show a shortcut overlay (current keys for slow down, speed up, reset). Dismiss with Escape or a click outside.
- On YouTube watch pages, **Speed preferences** sits in the native player bar (right-hand controls) so it appears and hides with YouTube’s own chrome. If that bar is hidden, the same link shows on the video overlay.
- **Speed preferences** opens the settings side panel.

### Settings (popup / side panel)

Stored in `chrome.storage.sync`:

| Key | Meaning |
|-----|---------|
| `customSpeeds` | Ordered list of rates (1× cannot be removed) |
| `shortcuts` | `speedUp`, `speedDown`, `reset` |
| `pausingResetsSpeed` | If true, pause sets rate to 1× |
| `skipSilenceEnabled` | Preference for caption-gap skipping (toggle via settings checkbox) |
| `skipSilenceGapThreshold` | Minimum caption gap (seconds) to skip |
| `enableNumberShortcuts` | Reserved / default true (not exposed in current popup) |
| `showSpeedButtons` | Show the on-video Speed preferences link (default true) |
| `showShortcutHints` | Tooltips include shortcut keys (default true) |

The Add speed field uses the input’s min/max constraints without additional helper copy. The popup footer has **Send feedback** (https://dannyhope.co.uk/video-speed-controller/feedback) and “A Danny Hope product”. Feedback opens the public form; submissions become GitHub issues labelled `feedback` in this repo (see `SETUP.md`). People sending feedback never see GitHub.

### Skip silence

- Uses HTML5 `textTracks` captions/subtitles when available.
- Skips gaps between cues longer than the threshold.
- Shows feedback such as `Skipped Ns` or `No captions available`.

### YouTube embeds

- Detects `youtube.com/embed` / `youtube-nocookie.com/embed` iframes.
- Uses the YouTube IFrame Player API to set playback rate when no local `<video>` is available.

### Privacy

- No developer backend, analytics, or advertising.
- Settings sync via Chrome’s sync storage only.
- See `privacy-policy.html`.

---

## Scenarios

### Speed stepping
- **Given** a video is playing with the default speed list  
  **When** the user presses the speed-up shortcut  
  **Then** playback moves to the next faster rate in the list (and cannot go past the top).
- **Given** playback is not at 1×  
  **When** the user presses reset  
  **Then** playback returns to 1×; pressing reset again restores the previous non-1× rate when known.

### Shortcuts
- **Given** a shortcut field contains comma-separated keys  
  **When** the user presses any listed key  
  **Then** that action runs (while focus is not in an input).

### YouTube structure
- **Given** the user is on a YouTube watch page  
  **When** the HTML5 player shell or right-hand controls are missing after a grace period  
  **Then** the extension shows a visible alarm and stops changing that page rather than guessing.

### Another install
- **Given** two different installs of Video Speed Controller are enabled in the same browser (for example Chrome Web Store and Load unpacked)  
  **When** they discover each other on a site  
  **Then** a visible banner says another *install* is running and points the user at the browser’s extensions page (both may keep running).
- **Given** only one install is enabled  
  **When** that install is open in more than one tab on the same site  
  **Then** no duplicate banner is shown.

### Feedback
- **Given** a visitor opens Send feedback from the popup or product page  
  **When** they submit the form with a message  
  **Then** a GitHub issue labelled `feedback` is created in `dannyhope/video-speed-controller` and they never see GitHub.
- **Given** they tick Include diagnostic information  
  **When** the issue is filed  
  **Then** the issue also has the `has-diagnostics` label and a diagnostics section.
- **Given** sending fails  
  **When** the form reports an error  
  **Then** their message text is kept and they can Try again (with an optional link to the shared feedback hop).

## Non-goals

- Replacing site-native players’ full UI.
- Capturing or uploading video content.
- Running on pages without media the user is watching.

---

## Accessibility

No thought has been given to a formal accessibility level or WCAG target for this extension. Some controls have labels and live regions; that is incidental, not a commitment.

## Related docs

| Doc | Role |
|-----|------|
| [`design.md`](./design.md) | How it should look |
| [`../publish/LISTING.md`](../publish/LISTING.md) | Chrome Web Store copy |
