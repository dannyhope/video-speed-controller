# Video Speed Controller — Usability issues

Predicted failure points from cognitive walkthroughs. Not the same as `_docs/feedback/`.

## ui-discover-speed-keys

| Field | Value |
|-------|--------|
| **id** | `ui-discover-speed-keys` |
| **feature** | Default keyboard shortcuts (A / D / S) |
| **user goal** | “Speed this video up without digging through the site’s menus.” |
| **action** | Try to change playback speed on a normal video page |
| **cw failure** | will-try — Will they try the right effect via keys, or only hunt UI? |
| **why** | Shortcuts are invisible until someone presses `?` or opens Speed preferences. A new user may assume the extension does nothing if they never find a control. |
| **severity** | high |
| **status** | open |
| **test** | “You’re watching a video. Make it play faster. Don’t ask me how.” |

## ui-find-speed-preferences

| Field | Value |
|-------|--------|
| **id** | `ui-find-speed-preferences` |
| **feature** | On-video / YouTube-bar Speed preferences link |
| **user goal** | “Open the place where I change speeds and shortcuts.” |
| **action** | Notice and activate Speed preferences |
| **cw failure** | will-notice |
| **why** | The link only appears on hover / with YouTube chrome, and sits among native player controls. Easy to miss on sites with busy overlays. |
| **severity** | high |
| **status** | open |
| **test** | “Find where you would change which keys control speed.” |

## ui-skip-silence-meaning

| Field | Value |
|-------|--------|
| **id** | `ui-skip-silence-meaning` |
| **feature** | Skip silence / no-captions setting |
| **user goal** | “Skip boring quiet bits if the tool can.” |
| **action** | Interpret the Skip silence checkbox and decide whether to enable it |
| **cw failure** | will-associate |
| **why** | Label talks about captions/gaps; people may think it is VAD silence detection or that it always works without captions. |
| **severity** | medium |
| **status** | open |
| **test** | “What do you think this Skip silence option will do on a video with no captions?” |

## ui-duplicate-install-vs-tabs

| Field | Value |
|-------|--------|
| **id** | `ui-duplicate-install-vs-tabs` |
| **feature** | Duplicate-install banner |
| **user goal** | “Know if I accidentally have two Video Speed Controllers installed.” |
| **action** | Read the banner when it appears |
| **cw failure** | will-associate |
| **why** | An older wording said “another copy on this page,” which people took to mean a second install on disk when it was only another tab of the same install. |
| **severity** | medium |
| **status** | fixed |
| **test** | “You have one install and two tabs on the same site. Do you expect a warning?” |
