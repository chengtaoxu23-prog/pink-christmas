# Cross-browser QA report — pink-christmas

Task: `task-14` (Cross-browser QA: WebKit/Safari-class + Firefox). App source was not modified.
Artifacts live only under `tests/cross-browser/` and `/tmp/pinkshots/cross-*.png`.

## Verdict

| Engine | Browser / version | Result |
| --- | --- | --- |
| WebKit (Safari-class) | Playwright WebKit **26.0** (`Version/26.0 Safari/605.1.15`), headless, macOS 27.3 | **Core experience PASS** — 63/67 checks. The 4 failures are one Safari-class behaviour: dialog focus restoration after mouse-opened dialogs. No console errors, page errors, 404s or failed requests on any page. |
| Firefox | Playwright Firefox **140.0.2** | **BLOCKED by environment** — the browser cannot launch in this headless environment (see “Environment limitations”). Not an app failure; no app-level Firefox result can be claimed. |

Rebuild/server: not needed; tests ran against the existing preview build at `http://127.0.0.1:4173` (`?test=1&quality=high`).

## How to reproduce

```bash
cd pink-christmas
node tests/cross-browser/verify.mjs webkit     # writes results-webkit.json + /tmp/pinkshots/cross-webkit-*.png
node tests/cross-browser/verify.mjs firefox    # currently fails at browser launch in this env
```

`verify.mjs` is a self-contained Playwright runner (desktop 1440×900, reduced-motion, maker page, mobile 390×844 with touch). Raw evidence: `tests/cross-browser/results-webkit.json`.

## Real Safari/WebKit findings

### F1 — Dialog close leaves focus on `<body>` (or the closed dialog) instead of the trigger — *needs app fix*

Observed: opening hints / camera / wish-star / camera via **mouse click** and closing (Escape, backdrop, or button) leaves `document.activeElement` as `BODY` or the closed `<dialog>`, not the trigger button:

- hints → Escape: `active=BODY` (expected `hints-btn`)
- hints → backdrop click: `active=hints-dialog` (closed dialog; expected `hints-btn`)
- wish-star → Escape: `active=BODY` (expected `.wish-star`)
- camera dialog → Escape: `active=BUTTON` inside/around closed dialog (expected `gesture-btn`)

Root cause (verified with isolated minimal pages in the same WebKit build): WebKit/Safari does **not** focus buttons on mouse click, and the app relies solely on the browser's native `<dialog>` “previously focused element” restoration:

1. Minimized repro: focus `#a` → programmatic `showModal()` → Escape → focus returns to `#a` (works).
2. Same page, focus `#a` → mouse-click the opener → showModal → close → focus lands on `BODY` (the previously focused element was body, because WebKit does not focus the clicked button).
3. In the app, wish dialog opened via keyboard-focused star hotspot + Enter **does** restore focus to `data-id="star"` (verified: `{"tag":"BUTTON","cls":"hotspot","dataId":"star","aria":"许愿星"}`). The failure is specific to click/tap-opened dialogs, which is how most users open hints/camera.

Impact: keyboard/screen-reader users lose their place after closing any click-opened dialog on Safari. Chromium passes the equivalent assertions (existing `tests/e2e/05-dialogs.spec.mjs`), so this is Safari-class-only.

Suggested fix (not applied, source read-only): in `GiftUI.showDialog()` capture the trigger (`document.activeElement` at open time, before `showModal()`; for click-opened dialogs Safari won't have focused the button, so pass the trigger explicitly from `openHints`/`openCameraDialog`/hotspot handlers) and restore focus in `_onDialogClosed`/`closeDialog` with `focus({ preventScroll: true })`.

### F2 — Native Tab skips buttons and hotspots in default WebKit (Safari keyboard setting) — *caveat*

In Playwright WebKit 26.0 (matching Safari's default “Press Tab to highlight each item on a webpage” = off):

- Tab on the cover blurs the JS-focused `#enter-btn` to `<body>` instead of moving to `#cover-sound-btn`.
- Tab after entering the scene also moves focus to `<body>`; the 16 hotspot buttons cannot be reached by native Tab.
- `inert` itself works correctly: Tab never moved focus into the inert `#app` while the cover was open.
- What does work in WebKit: initial focus is on `#enter-btn` and **Enter enters the gift**; arrow keys (`ArrowLeft/Right/Up/Down`), `+`/`-`, `R`, and `Escape` work; programmatic focus + Enter on a hotspot opens its dialog; dialog internal focus (`wish-input`, close button) is set by JS; focus return for the keyboard-opened wish dialog works (F1).

Impact: `<p class="sr-only" id="scene-help">` tells users “按 Tab 可以找到树上发亮的挂饰并按回车触碰它们” and the top skip-link assumes Tab-to-links. That instruction is false under default Safari settings; it only works when Safari's “Press Tab to highlight each item” / full keyboard access is enabled. Worth rephrasing or adding a non-Tab affordance (e.g. shortcut that focuses the first hotspot).

## Confirmed working on WebKit 26.0 (all PASS)

- **Load / diagnostics:** 0 console errors, 0 page errors, 0 failed requests, 0 HTTP ≥ 400, 0 unexpected native dialogs on gift, personalization, maker, reduced-motion and mobile sessions. Only extra console noise is MediaPipe’s `INFO: Created TensorFlow Lite XNNPACK delegate for CPU.` (typed as console error by the library; also seen in Chrome).
- **Capabilities:** WebGL 2.0 on `Apple GPU` (no fallback card), native `<dialog>`/`showModal`, `inert` in `HTMLElement.prototype`, `AbortController`, `structuredClone`, `ResizeObserver`, `IntersectionObserver`, `CSS.registerProperty`, 6 `@property` rules parsed as `CSSPropertyRule`, `backdrop-filter` + `-webkit-backdrop-filter`, `100dvh`/`100svh` (body resolves to 900px at 1440×900), `color-mix`, `:has()`, `text-wrap: balance`, View Transitions, `navigator.clipboard.writeText`, `mediaDevices.getUserMedia`, WebAssembly, Web Audio, secure context.
- **CSS visual features:** dock `backdrop-filter: blur(20px) saturate(1.3)` and icon `blur(14px) saturate(1.2)` are applied (`-webkit-` and unprefixed), `--accent` resolves to `rgb(255, 141, 185)`, vendored Cormorant Garamond loaded (4 faces).
- **Scene:** cover → Enter → cover hidden, `#app.inert=false`, focus `gesture-btn`, whisper shown; renderer active (3024 frames, 30 programs, 105 geometries, 17 textures, 3 composer passes, `dataUrlLength` 30k); screenshots show the fully rendered pink tree, snow, gifts, bokeh and lighting.
- **Interaction:** mouse drag rotates theta (0.163 → −1.598 rad), wheel zoom (1.0 → 0.806), reset button restores initial framing, ArrowLeft orbits (theta 0.160 → 1.744; same direction convention as Chromium where ArrowRight decreases theta).
- **Dialogs:** hints opens natively (focus inside, `isModalOpen` true, auto-rotate paused, 10 rows, counts `0 / 10`), Escape/backdrop/close all close and resume auto-rotate (focus return is F1); wish dialog: star hotspot via keyboard Enter → textarea focused → blank validation error → submit marks progress (`found=1`) and closes → reopen prefilled → copy gives `已复制` + toast `愿望已复制。要不要发出去，由你决定。` without closing; letter dialog via 7 balls + envelope shows custom `to`/`from`/paragraphs and P.S.; camera dialog opens with 3 points, in-app note hidden, no camera requested on open, Escape/“先用手触摸” close.
- **Personalization:** `?to=小满&from=阿许&msg=…` reflected in title, cover, brand, letter body (2 paragraphs), sender; no XSS.
- **Maker:** live preview + counters, URL generation with encoded params and `#open-preview href` matching, `target=_blank`, copy link → `已复制` + status, preview popup loads the personalised gift (`Merry Christmas · 给小满`, cover `小满`, no test hook, fallback hidden), diagnostics clean.
- **Reduced motion:** media query observed by view/scene/fx, auto-rotation off and theta drift 0 over 1.4 s, hints dialog animation `none`, dialog still works, diagnostics clean. (`enterMs` measured 900 ms because of the runner’s 800 ms settle wait; the cover-exit animation itself is the reduced 60 ms path.)
- **Mobile 390×844 (touch, DPR 2):** no horizontal overflow before/after enter, cover fills viewport, CTA 54 px and in-viewport, initial focus `enter-btn`, tap enters, all dock controls 44–48 px, in-viewport and hit-testable; two-finger touch pinch zooms to clamp 0.58 without rotating; one-finger touch drag rotates theta; hints dialog fits (paper 10–380 × 10–834, scroll 1125 > 822), close 44×44, reset below fold scrolls into view and two-step tap reset works; camera dialog fits, enable button 48 px; screenshots show correct mobile layout.
- **Camera / gesture:** plain open-close never requests camera. With a simulated denial (`Navigator.prototype.mediaDevices.getUserMedia` rejecting `NotAllowedError` via init script) the panel reaches `error` in ~200 ms with message `摄像头权限被拒绝了。可在浏览器地址栏重新允许，再试一次。` and chip `摄像头没有打开`, panel stays open, no console/page errors, auto-rotate resumes, closing releases `srcObject`. Without denial, WebKit headless on this machine actually obtained a live camera stream and reached `ready` (3.7–10.9 s); closing the panel released the stream and resumed auto-rotate. No crash in either path.

## Environment limitations

1. **Firefox cannot launch here.** Playwright Firefox 140.0.2 (`firefox-1489`) binary runs (`--version` → `Mozilla Firefox 140.0.2`), but launching it via Playwright fails on this macOS 27.3 host:
   - headless: hangs until kill; browser log: `sandbox_extension_issue_file_to_process failed for …/plugin-container.app: 1 (Operation not permitted)` and `Crash Annotation GraphicsCriticalError: |[0][GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt`.
   - headful: exits code 1 with the same sandbox error plus `UNSUPPORTED (log once): POSSIBLE ISSUE: unit 1 GLD_TEXTURE_INDEX_2D is unloadable and bound to sampler type (Float)`.
   - Attempts with `MOZ_DISABLE_SANDBOX=1`, `MOZ_DISABLE_CONTENT_SANDBOX=1`, `MOZ_DISABLE_GPU_SANDBOX=1`, `MOZ_WEBRENDER=0`, and prefs `security.sandbox.content.level=0`, `gfx.webrender.software/all` did not change the outcome. This is an environment/Playwright-Firefox incompatibility, not an app result. A Firefox pass/fail still needs a working Firefox host.
2. **Playwright installer extraction hangs under Node 26.13.1.** `npx playwright install webkit firefox` downloaded the WebKit zip (73,416,098 bytes, matching CDN Content-Length) but stalled extracting the first file (`libwebrtc.dylib`) with the process idle. Browsers were installed manually from the official zip URLs into the Playwright cache (`webkit-2191`, `firefox-1489`) with the cache markers; WebKit then launched normally. This is tooling friction, not app behaviour.

## Artifacts

- Runner + raw results: `tests/cross-browser/verify.mjs`, `tests/cross-browser/results-webkit.json`, this report.
- Screenshots (`/tmp/pinkshots/`): `cross-webkit-desktop-cover.png`, `cross-webkit-desktop-entered.png`, `cross-webkit-desktop-hints.png`, `cross-webkit-desktop-camera-dialog.png`, `cross-webkit-desktop-letter.png`, `cross-webkit-desktop-maker.png`, `cross-webkit-mobile-cover.png`, `cross-webkit-mobile-entered.png`, `cross-webkit-mobile-hints.png`, `cross-webkit-mobile-camera-dialog.png` (1.4–1.9 MB each; visually verified: tree, snow, blur backdrop, fonts and mobile dock all render correctly).

## Recommended next steps

1. Fix F1 in app source (explicit dialog focus restoration) — this is the only real WebKit regression vs Chromium and causes the 4 failing checks.
2. Revisit the Tab-based hotkey copy/skip-link (F2) for Safari’s default keyboard mode.
3. Run the same `verify.mjs firefox` on a host where Playwright Firefox can start (or with a newer Playwright Firefox build) to complete the Firefox column.
