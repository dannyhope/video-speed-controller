# Video Speed Controller

Chrome extension that lets you control HTML5 video playback speed on any website with customisable keyboard shortcuts and a Speed preferences link.

## Defaults

| Key | Action |
|-----|--------|
| **D** | Speed up |
| **A** | Slow down |
| **S** | Reset / toggle normal speed |

Change speeds and shortcuts from the extension popup (or **Speed preferences** on the video).

## Load unpacked (local)

Do **not** load this repo folder. Chrome rejects `_docs` (names starting with `_` are reserved).

For a one-step launch, double-click [`Launch Video Speed Controller.command`](Launch%20Video%20Speed%20Controller.command). It installs dependencies when needed, rebuilds `dist/`, opens Chrome’s extensions page, and starts the local development server.

The preferred local hostname is recorded in [`.local-domain`](.local-domain) as `video-speed-controller.local`. The preferred development port is recorded in [`.dev-port`](.dev-port) as `5237`. Run `npm run dev` to serve the repository on `127.0.0.1:5237`; the command checks the hostname first and supports normal browser live reload when the page is open through Bombay’s shared port-80 proxy.

Bombay route required: `video-speed-controller.local` → `127.0.0.1:5237`.

1. `npm run pack:unpacked` — writes a Chrome-safe copy to `dist/`
2. Open `chrome://extensions/`
3. Enable **Developer mode**
4. **Load unpacked** → select the `dist` folder
5. After code changes, run `npm run pack:unpacked` again, then reload the extension
6. Open a page with a video and try **D** / **A**

## Firefox (temporary add-on)

Temporary add-ons are removed when Firefox quits. This repo does not produce a signed `.xpi`.

1. `npm run pack:firefox` - writes a Firefox-safe copy to `dist-firefox/`
2. Open `about:debugging#/runtime/this-firefox`
3. **This Firefox** → **Load Temporary Add-on…** → select `dist-firefox/manifest.json`
4. After code changes, run `npm run pack:firefox` again, then click **Reload** on the add-on
5. Open a page with a video and try **D** / **A** / **S**

## Safari (macOS)

1. `npm run build:safari-macos` — packs `dist-safari/`, generates the Xcode project, and builds the host app
2. Open the built app: `safari-xcode/DerivedData/Build/Products/Debug/Video Speed Controller.app`
3. In Safari → Settings → Developer, turn on **Allow unsigned extensions** (your Mac password)
4. In Safari → Settings → Extensions, enable **Video Speed Controller**
5. Open a page with a video and try **D** / **A** / **S**

Tickable smoke-test helper: [`_docs/safari-smoke-test/index.html`](_docs/safari-smoke-test/index.html).

Browser matrix: [`_docs/browser-support.md`](_docs/browser-support.md).

## Chrome Web Store publish

Open [`publish/index.html`](publish/index.html) in a browser — checklist, copy-paste fields, images, and the upload zip.

## Docs

- [`_docs/spec.md`](_docs/spec.md) — how it should work  
- [`_docs/design.md`](_docs/design.md) — how it should look  
- [`privacy-policy.html`](privacy-policy.html) — for store hosting  

## Feedback

Send it at [dannyhope.co.uk/video-speed-controller/feedback](https://dannyhope.co.uk/video-speed-controller/feedback). It lands as a GitHub issue in this repo (you will not see GitHub). Setup: [`SETUP.md`](SETUP.md).

## Start (Sheepdog)

Start: `scripts/launch.sh` (or `npm run dev`).

## Page contract

YouTube structural selectors live in `page-contract.js`. If YouTube changes its player chrome, the extension shows an on-page alarm instead of guessing.
