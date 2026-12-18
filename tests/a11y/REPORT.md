# Pink Christmas — Accessibility Audit (task-15)

Date: 2026-12-18 · Scope: current built preview (`docs/`) served at `http://127.0.0.1:4173`
· Read-only on app source (no app files modified).

## Method

- **Automated:** `@axe-core/playwright` 4.10.2 with tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`, run against the real DOM in:
  - Gift (`/?test=1&quality=high`): cover, entered scene, hints dialog, wish dialog with content, letter dialog, camera dialog, gesture panel (`data-gesture-state=ready` set directly), WebGL error fallback.
  - Maker (`/maker.html`): initial form, generated-result state.
  - Mobile (390×844, touch): cover, entered, hints dialog, camera dialog, maker initial + result.
  - Script: `tests/a11y/axe-audit.mjs`; raw output: `tests/a11y/evidence/axe-results.json`; console log: `tests/a11y/evidence/axe-run.log`.
- **Manual keyboard/DOM checks** in headless Chrome: cover focus/tab order, enter, full forward and reverse tab order, hotspot reachability/visibility/focus ring, dialog focus containment + Escape + focus restore, ARIA state transitions, gesture collapse state, fallback state, maker keyboard flow, and reduced-motion CSS inspection.
  - Raw probes: `tests/a11y/evidence/keyboard-probe-scene.json`, `tests/a11y/evidence/keyboard-probe-tabs-fallback-maker.json`.
- **Validation:** every finding below was reproduced in the rendered DOM; axe-only items were checked against the actual attributes/roles. Colour contrast was checked manually because axe reports gradient/backdrop-backed text as `incomplete` (406 nodes), not as violations.
- **Not covered:** real screen-reader speech output (NVDA/VoiceOver), actual camera/MediaPipe flow (panel DOM audited from a directly-set visual state), real mobile devices, no-JS state. Existing `tests/e2e` specs were read for prior coverage, not rerun as a full suite.

## Automated result summary

| State | Violations | Notes |
|---|---|---|
| cover (desktop/mobile) | 0 | contrast `incomplete` only |
| entered scene (desktop/mobile) | 2 | `aria-prohibited-attr` (serious), `region` (moderate) |
| hints dialog (desktop/mobile) | 0 | |
| wish dialog with content | 0 | |
| letter dialog | 0 | |
| camera dialog (desktop/mobile) | 0 | |
| gesture panel (ready) | 2 | same as entered scene |
| WebGL fallback | 1 | `region` (moderate) |
| maker initial / result (desktop/mobile) | 0 | contrast `incomplete` only |

No `critical` issues, no `aria-*` state / dialog-name / label violations elsewhere. Two rule IDs total: `aria-prohibited-attr` (serious, 3 nodes across states) and `region` (moderate, 13 nodes across states).

---

## Prioritized findings

### P1 — Skip link breaks after entering the gift (hidden target)

**Where:** `index.html:21` (`<a class="skip-link" href="#enter-btn">`), `src/ui/GiftUI.js:144-168` (`enterApp()` hides `#cover`), `index.html:195` (`#enter-btn` lives inside `#cover`).

**Evidence (real DOM, post-enter):**
- `.skip-link` still has `href="#enter-btn"`; `#cover.hidden === true`, so the target is not rendered (`coverHidden: true`).
- Focusing `.skip-link` and pressing Enter leaves `document.activeElement === BODY` and `location.hash === "#enter-btn"`; no element receives focus. Before entering, the same action correctly focuses `#enter-btn`.
- On the fallback screen the same link remains the only tab stop and also targets the hidden `#enter-btn`.

**Impact:** Keyboard/screen-reader users who rely on the first focusable control ("跳到礼物") get dumped onto `<body>` after entering; on the fallback screen there is no working way to reach content at all via the skip link.

**Suggested fix:** point the skip link at the post-enter main surface and manage it when the cover lifts. For example:
```html
<!-- index.html -->
<nav class="dock" id="dock" aria-label="礼物控制" tabindex="-1">
```
```js
// src/ui/GiftUI.js — inside enterApp(), after app.inert = false
const skipLink = document.querySelector('.skip-link');
skipLink?.setAttribute('href', '#dock');
```
and in `showFallback()` (`src/main.js:43-59`) set `href` to `#webgl-fallback` (with `tabindex="-1"` on the fallback, see P1b). Keeping `href="#enter-btn"` only while the cover is open preserves the current good behaviour.

---

### P1b — WebGL error fallback is not announced, cannot receive focus, and is outside landmarks

**Where:** `index.html:307-314` (`<div class="fallback" id="webgl-fallback" hidden>`), `src/main.js:43-59` (`showFallback`), `src/styles/app.css:3250-3315`.

**Evidence (after `webglcontextlost`):**
- `document.activeElement === BODY`; fallback has no `role`, no `aria-live`, no `tabindex`, and no programmatic focus call. `#app` is `inert` and `#cover` is hidden; the only focusable element on the page is `.skip-link` (which targets hidden `#enter-btn`, see P1).
- Axe: `[moderate] region — All page content should be contained by landmarks`, node `#webgl-fallback`.
- Text shown: "光线暂时走神了 / 这棵树的光暂时走丢了。刷新一下页面，它就会回来。" — a sighted user sees it; a screen-reader user gets no announcement and no focused content.

**Impact:** The only recovery message for a failed WebGL context is silent to assistive tech and not reachable by keyboard focus.

**Suggested fix:**
```html
<!-- index.html -->
<main class="fallback" id="webgl-fallback" tabindex="-1" aria-labelledby="fallback-title" hidden>
  <div class="fallback__card">
    <p class="eyebrow">A LITTLE PINK CHRISTMAS</p>
    <h2 id="fallback-title">这棵树需要一点更新的光</h2>
    ...
```
```js
// src/main.js — inside showFallback(), after fallback.hidden = false
const fallback = $('webgl-fallback');
fallback?.focus?.({ preventScroll: true });
document.querySelector('.skip-link')?.setAttribute('href', '#webgl-fallback');
```
`role="main"` or `<main>` fixes the landmark violation; focusing the container (with `tabindex="-1"` and possibly `role="alert"`/`aria-live="assertive"`) announces the failure and moves keyboard focus to the message. Also hide/remove the stale skip link target while the fallback is up.

---

### P2 — Gesture button's ARIA state is stale after collapsing the panel, and it opens a dialog without `aria-haspopup`

**Where:** `index.html:77-86` (`#gesture-btn` has `aria-expanded="false" aria-controls="gesture-panel"`), `index.html:112-114` (`#gesture-collapse-btn` has `aria-expanded="true"` but no `aria-controls`), `src/main.js:989-1006` (`openGesturePanel` / `hideGesturePanel`), `src/main.js:1130-1163` (`toggleGestureCollapsed`, click handlers).

**Evidence (real DOM):**
- Open panel (state set as `openGesturePanel` does), then activate `#gesture-btn`: panel gets `is-collapsed`, `#gesture-collapse-btn` updates to `aria-expanded="false"` / label "展开手势面板", but `#gesture-btn` remains `aria-expanded="true"` while its controlled panel is collapsed.
- `#gesture-btn` is the control that opens the **camera dialog** when the panel is closed (`src/main.js:1139-1151`), yet it has no `aria-haspopup="dialog"` (unlike `#hints-btn`, `index.html:88`). Screen readers announce "collapsed, button" rather than "has dialog".
- `#gesture-collapse-btn` has no `aria-controls` linking it to `.gesture-panel__body`.

**Impact:** Screen-reader users receive contradictory state ("expanded" while the panel is collapsed) and no advance notice that the gesture button opens a dialog. Also a real inconsistency between two controls claiming the same expanded state.

**Suggested fix:** keep one source of truth for the panel's expanded state and match the control's actual behaviour:
```js
// src/main.js
function toggleGestureCollapsed() {
  if (!gesturePanel || !gesturePanelOpen) return;
  const collapsed = gesturePanel.classList.toggle('is-collapsed');
  if (collapseButton) {
    collapseButton.setAttribute('aria-expanded', String(!collapsed));
    collapseButton.setAttribute('aria-label', collapsed ? '展开手势面板' : '收起手势面板');
  }
  gestureButton?.setAttribute('aria-expanded', String(!collapsed));
}
```
And decide the gesture button's semantics:
- If it stays a dual-purpose control, add `aria-haspopup="dialog"` in `index.html:77` for the closed state. Better: keep `#gesture-btn` as "隔空手势" opener (add `aria-haspopup="dialog"`, drop `aria-expanded`/`aria-controls` from it) and let `#gesture-collapse-btn` own expanded/collapsed, with `aria-controls="gesture-panel-body"` and `id="gesture-panel-body"` on `.gesture-panel__body`.
- Also update `aria-label` on `#gesture-btn` (currently only visible text "隔空手势", which does not mention the camera dialog) if the dialog-opening behaviour is retained.

---

### P2 — `aria-label` on role-less containers is ignored (axe serious on `#wish-star-layer`)

**Where:** `src/ui/GiftUI.js:122` (`this.wishStarLayer?.setAttribute('aria-label', '我的愿望')`), `index.html:69` (`<div class="wish-star-layer" id="wish-star-layer">`), `index.html:174` (`<div class="hotspots" id="hotspots" aria-label="圣诞树上的互动挂饰">`), `index.html:269` (`<div class="hints__total" aria-label="已发现">`).

**Evidence:**
- Axe `[serious] aria-prohibited-attr` on `#wish-star-layer` in `entered`, `gesture-panel`, and `mobile-entered`: "aria-label attribute cannot be used on a div with no valid role attribute." The div is a generic container; the label is not exposed.
- `#hotspots` has the same pattern (generic div + `aria-label`, 16 buttons inside); axe does not flag it separately, but the label is likewise not exposed as a group name. `.hints__total` (`div` with `aria-label="已发现"`) is the same pattern inside the hints dialog.
- User impact is limited for `#wish-star-layer` because the child `.wish-star` button already carries `aria-label="查看我的愿望：…"`; the lost grouping is minor. Still, the construct is invalid and easy to fix.

**Suggested fix:** give the containers a role that permits naming, or drop the redundant label.
```html
<!-- index.html -->
<div class="wish-star-layer" id="wish-star-layer" role="group" aria-label="我的愿望"></div>
<div class="hotspots" id="hotspots" role="group" aria-label="圣诞树上的互动挂饰"></div>
<div class="hints__total" role="group" aria-label="已发现">…</div>
```
(or remove `GiftUI.js:122` entirely if the layer should stay unlabeled; the button name is sufficient). If `#hotspots` is given `role="group"` inside the landmark fix below, both the region and naming issues are resolved.

---

### P2 — Entered scene content sits outside landmarks (axe moderate)

**Where:** `index.html:23-177` — `#scene` canvas (`:24`), `#wish-star-layer` (`:69`), `#scene-help` (`:165`), `#hotspots` (`:174`); `#app` (`:23`) is a plain `<div>`. Cover only has a labeled `<section>`; after entering, the visible stage has no `main`/region landmark.

**Evidence:** Axe `[moderate] region` lists `#scene`, `#wish-star-layer`, `#scene-help`, `#hotspots` in `entered`, `gesture-panel`, `mobile-entered`, and `#webgl-fallback` in fallback. The same 4 nodes reproduce at both 1280×800 and 390×844.

**Impact:** Landmark navigation ("main content", "region") skips the entire canvas/hotspots experience; screen-reader users must traverse the whole DOM linearly to reach the interactive tree.

**Suggested fix:** make `#app` the main landmark after the cover is gone (or wrap the stage in `<main>`):
```html
<div id="app" class="app" data-entered="false" role="main" aria-label="粉色圣诞树">
```
`<header class="hud">` and `<nav class="dock">` remain usable landmarks inside it. The fallback fix (P1b) handles `#webgl-fallback` with `<main>`. Cover already has `aria-labelledby="cover-title"`, so it passes while shown.

---

### P3 — Wish textarea placeholder contrast is ~3.34:1 (below 4.5:1 AA)

**Where:** `src/styles/app.css:2734-2737` (`.wish-form textarea::placeholder { color: rgba(242, 218, 226, 0.42); }`), textarea background `rgba(15, 6, 13, 0.56)` over the dialog paper gradient (`#4a1c3c → #2f1027 → #1f0a1b`).

**Evidence:** axe returned **no** contrast violation (all 406 colour-contrast checks were `incomplete` because backgrounds are gradients/backdrop-filter). Manual alpha-compositing over the textarea surface gives:
- placeholder: `rgba(242,218,226,0.42)` → **≈3.34:1** across the paper gradient (`#1d0a18`–`#291022` surface). Placeholder is 1.02rem normal-weight text → requires 4.5:1.
- The adjacent `.field-count` (`0.52` alpha, 0.69rem) computes ≈4.45–4.54:1 on the gradient; it sits at the bottom of the textarea where the surface is darker (≈4.53:1), so it is borderline-pass, not flagged as a failure.

**Suggested fix:** raise the placeholder alpha to at least `0.55` (≈4.9:1) or reuse `--ink-muted`:
```css
.wish-form textarea::placeholder {
  color: rgba(242, 218, 226, 0.55);
}
```
This affects only the wish dialog; the maker page placeholders (`maker.css:703`, 0.55 over the darker input) compute ≈5.5–5.7:1 and pass.

---

### P3 — Sighted keyboard users get no visible keyboard-control hint; whisper live region may not announce

Two smaller items, validated in DOM but lower impact:

1. **No visible keyboard help.** `index.html:65-67` (`#stage-note`, `aria-hidden="true"`) advertises only drag / wheel / pinch / click. The keyboard controls (arrows, `+`/`-`, `R`, Tab) exist only in the sr-only `#scene-help` (`index.html:165`) attached to the canvas description. Keyboard handling is global (`src/main.js:491-540`), so it works, but a sighted keyboard-only user has no discoverable hint. **Suggestion:** include keyboard keys in `#stage-note` (e.g. "方向键旋转 · +/− 缩放 · R 复位 · Tab 选挂饰"), or reveal a keyboard hint when focus enters `#dock`/`#hotspots` via `:focus-within`.
2. **Whisper live region hardening.** `#whisper` is `hidden` in markup (`index.html:71`); `_pumpWhisper()` sets `textContent` while still hidden and only then sets `hidden = false` + adds `.is-visible` (`src/ui/GiftUI.js:477-505`). Many screen readers do not announce a live-region mutation that happened while the region was `display:none`; users may miss story lines ("树为你亮了…", ball/gift lines). This cannot be proven without a real SR, so treat as a risk to verify with VoiceOver/NVDA. **Suggestion:** keep the live region rendered (e.g. `.sr-only` container or opacity-only hiding) and set the text after it is in the accessibility tree; `#toast-region` (persistent role=status, appends text) and `#gesture-chip`/`#wish-error`/`#generate-status` already follow the robust pattern.

---

## Verified working (no finding)

- **Cover:** initial focus is on `#enter-btn` (rAF focus in `GiftUI._setInitialCoverState`); Tab order `enter-btn → cover-sound → (browser chrome) → skip-link → enter-btn`; skip link works on the cover (`Enter` focuses `#enter-btn`); `#app` is `inert` while the cover is up (`appInert: true`).
- **Enter:** activating the cover moves focus to `#gesture-btn`; `#cover` is hidden; scene becomes the accessible main image (`role="img"` + label + `aria-describedby="scene-help"`).
- **Tab order into scene:** from `#brand`: sound → reset → gesture → hints → 9 visible hotspots (`star, ball-0..2, heart, globe, light, gift-0, gift-1`) → `BODY` → skip-link → `#brand`. All tab stops are in-viewport; no hidden/offscreen focus stops. Hotspots are 44×44, visible-only, labelled dynamically ("许愿球 1，已点亮" etc.), and have a visible custom focus ring (`::before` 2px border + glow) and label (`::after`); `pointer-events:none` on hotspots is intentional so canvas drag works.
- **Dialogs (native `<dialog>`):** all four have `aria-labelledby` pointing at existing titles; background is inert while open (Tab never reaches page controls outside; focus may pass through browser chrome/body at the sequence end, standard native-dialog behaviour); Escape and backdrop close; focus returns to the trigger (hints → `#hints-btn`, camera → `#gesture-btn`, wish → star hotspot / `.wish-star`, letter → envelope hotspot). Initial focus: wish textarea; letter/camera close button; hints dialog body (Chrome's focusable scroll container, then close button). Empty-wish validation shows `role="alert"` error and returns focus to the textarea.
- **ARIA toggles:** sound buttons update both `aria-pressed` and `aria-label`; sensitivity group uses `aria-pressed` correctly; `aria-haspopup="dialog"` present on `#hints-btn`; `aria-expanded` on `#gesture-collapse-btn` updates (only the gesture-button sync is missing, see P2).
- **Reduced motion:** `app.css:3673+` and `maker.css:1900+` disable animations/transitions globally and explicitly (halo, hotspot pulse, stars, spinners, etc.); JS disables idle auto-rotate. No motion finding.
- **Maker page:** 0 axe violations (desktop + mobile). Skip link works (`#main` has `tabindex="-1"`, Enter focuses `MAIN`); form labels are real `<label for>`, descriptions/counters wired via `aria-describedby`; generate keeps focus on the button and announces `#generate-status` (role=status); result section is `aria-labelledby="result-title"` and its controls (URL input, copy button, preview link) enter the tab order after generate; copy feedback uses role=status; heading order h1 → h2/h3 is sane.
- **Touch targets:** dock buttons 48px high, icon/close buttons 44×44, hotspots 44×44, cover sound button 44px high — meet 44px target guidance.
- **Mobile:** no additional axe violations beyond the shared `aria-prohibited-attr` and `region` findings.

## Artifacts

- `tests/a11y/axe-audit.mjs` — reproducible axe run (`node tests/a11y/axe-audit.mjs` from `pink-christmas/`, server already running on 4173 or set `A11Y_BASE_URL`).
- `tests/a11y/evidence/axe-results.json` — full raw axe results for 16 states (violations + incomplete contrast nodes + pass count).
- `tests/a11y/evidence/axe-run.log` — console summary of the final run.
- `tests/a11y/evidence/keyboard-probe-scene.json`, `keyboard-probe-tabs-fallback-maker.json` — raw DOM/keyboard probe evidence.
- Screenshots per state (outside repo): `/tmp/pinkshots/a11y/screens/`.
