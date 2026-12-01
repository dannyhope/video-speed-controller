# Browser support matrix

Last updated: 2026-09-17.

| Browser | Status | Build | Settings surface | Store |
|---------|--------|-------|------------------|-------|
| Chrome (latest) | Supported | `npm run pack:unpacked` → `dist/` | Side panel + toolbar popup | [Chrome Web Store](../publish/) |
| Firefox (128+) | Supported | `npm run pack:firefox` → `dist-firefox/` | Toolbar popup (no side panel) | [AMO](https://addons.mozilla.org/) — manual upload of zipped `dist-firefox/` |
| Safari macOS / iOS / iPadOS (latest) | Packaged via Xcode | `npm run build:safari-macos` (or pack + xcode + build) | Toolbar popup | Mac App Store (Safari Web Extension app) |

## Repeatable verification

```bash
npm test
npm run verify:browsers
```

Manual smoke (each browser):

1. Load the unpacked folder for that target (`dist/`, `dist-firefox/`, or Safari build from Xcode).
2. Open a page with HTML5 video; confirm `d` / `a` / `s` change speed and the overlay appears.
3. Open settings from **Speed preferences** — side panel on Chrome, popup tab on Firefox and Safari.
4. Change a setting; reload the tab; confirm persistence.

## Known differences

- **Side panel** is Chrome-only. Firefox and Safari use the action popup (or a settings tab if popup open is blocked).
- **Sync storage** follows each browser’s extension sync (Chrome sync, Firefox sync, iCloud Keychain where enabled for Safari).
- **Safari** requires Apple Developer signing before App Store submission; the converter output lives in `safari-xcode/` (gitignored).

See also [`spec.md`](./spec.md) for product behaviour.
