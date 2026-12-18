# E2E bug report & suite notes — pink Christmas gift (task-9)

Last updated: 2026-12-18 ~09:15 PST. Suite: `playwright.config.mjs` + `tests/e2e/**` (37 tests).
Run from `pink-christmas/`: `npm run build && npm run test:e2e`
(`webServer` reuses a server already listening on `http://127.0.0.1:4173`; `E2E_PORT` / `E2E_BASE_URL` / `E2E_WORKERS` supported; evidence screenshots in `/tmp/pinkshots/e2e-*.png`).

## Coverage → spec map

| Requirement | Spec |
| --- | --- |
| 1. Clean load, same-origin, no 404s, cover/enter | `01-load.spec.mjs` (4) |
| 2. Scene render, drag, wheel, two-finger pinch, reset, arrows, +/-, R | `02-view.spec.mjs` (6) |
| 3. All ten eggs, hints, persist/reload, reset clears | `03-eggs.spec.mjs` (3) |
| 4. Personalised URL, XSS safety, maker page | `04-personalization-maker.spec.mjs` (7) |
| 5. Dialogs: Escape/backdrop/focus, wish validation/copy, reset two-step | `05-dialogs.spec.mjs` (4) |
| 6. Gesture logic from synthetic 21-point hands | `06-gesture.spec.mjs` (7) |
| 7. Fake camera smoke (self-hosted model/WASM) | `07-fake-camera.spec.mjs` (1) |
| 8. Mobile 390×844 layout + touch + gesture panel | `08-mobile.spec.mjs` (3) |
| 9. Reduced-motion smoke + runtime media change | `09-reduced-motion.spec.mjs` (2) |

## Bugs / issues found

### BUG-1 (low) — MediaPipe prints an info line through `console.error`
- Repro: any gesture session with CPU fallback (e.g. fake camera in 07/08, desktop and mobile).
- Console: `error: INFO: Created TensorFlow Lite XNNPACK delegate for CPU.` — emitted by the TFLite runtime, not app code. It is the only console error in the gesture flow; no page errors, no failed requests.
- Impact: cosmetic/noise; could trip error monitoring. Could be filtered with a console shim around recognizer creation, or accepted as third-party noise.
- Test handling: explicitly allowlisted in `07`/`08` (`MEDIAPIPE_INFO_ERROR`); everything else still fails the clean-console assertion.

### BUG-2 (testability gap, not user-facing) — `feedGesture` resets `gestureUnarmed`
- `src/main.js` test hook sets `gestureUnarmed = false; unarmedNeutralSince = 0;` on every `__giftTest.feedGesture()` call.
- Impact: the post-modal handshake (after a dialog closes, require ~220 ms of neutral hand before gesture input is accepted again) cannot be exercised end-to-end through the hook.
- What is covered instead: while a modal is open, fed frames are ignored (theta unchanged, no drag started, pose stays `none`, cursor hidden).
- Suggested fix: include `unarmed` in `getGestureState()` (and/or allow a test-only way to feed raw frames without resetting unarmed).

### Test-harness / environment notes (not app bugs)
- **Mid-run rebuilds**: `docs/` was rebuilt by other agents while the suite was running (app.js rewritten at 08:58, 09:11; `src/ui/GiftUI.js` changed 09:06). This produced mixed-build runs and at least one non-reproducible failure (see below). Run `npm run build` once, freeze, then run the suite; do not run two Playwright runs or a build concurrently.
- **Async dialog `close` event**: `isModalOpen()` and auto-rotation are synced in the dialog's async `close` event; a few assertions initially read them immediately after `toBeHidden()` and raced. Tests now wait for `isModalOpen()===false` before checking auto-rotation.
- **Reduced motion via runner**: `test.use({ reducedMotion: 'reduce' })` was not applied in this setup (page `matchMedia` returned false). `09-reduced-motion.spec.mjs` creates explicit contexts with `reducedMotion: 'reduce'` instead; verified `matchMedia`, `view.reducedMotion`, `scene.reducedMotion`, `fx.reducedMotion` are all true.
- **Sub-pixel touch targets**: mobile reset button measured 43.9998 px at DPR 2; assertion allows ≥43.5 px.
- **Sub-pixel / WebGL probes**: `readPixels` is blank without `preserveDrawingBuffer`; scene-render evidence uses renderer stats (`info.render.frame/calls`, programs, geometries, composer passes) + evidence screenshot size instead.

### Non-reproducible failure seen during concurrent run (09:10)
- `03-eggs › wish star: keyboard hotspot opens dialog, blank submit shows error, submit saves wish + focus returns` failed once in a concurrent run (artifact page snapshot showed the successful post-submit state: wish star `查看我的愿望：愿这个冬天，所有温柔都朝你而来。`, `小秘密 1 / 10`, welcome whisper, no dialog). The error line was not retained by the runner, and the run overlapped a docs rebuild + `GiftUI.js` change + another Playwright run.
- Same test passes cleanly in isolation: 08:58 (5.5 s) and 09:05 (12.6 s). Treat as flake until reproduced on a frozen build; if it recurs, the likely assertions are focus return to the star hotspot or `after.view.auto === true`.

### Expected-green after test fixes (all verified unless noted)
- `02-view` auto-rotation: entering now starts with an intro close-up (`zoomFactor 0.84`) and `view.reset()`, so idle auto-rotation starts after the 2.5 s idle window; test waits for `view.autoRotating`.
- `03-eggs › all ten…`: `Expected 3, Received 4` was a test expectation issue — rotating to back-side ornaments also earns `circle`; assertions now check flags/count consistency. Re-verified PASS at 09:11.
- Back-side visibility: `ball-3..6`, `gift-2`, `bell` are intentionally hidden from the front; `envelope` is visible from the front once revealed. Tests rotate with real `ArrowRight` presses (`activateHotspotByRotating`) instead of expecting them visible up front.
- `05-dialogs` auto-rotation checks now wait for the async close event.
- `08-mobile` modal flag check waits for the async close event; touch threshold tolerance 43.5 px.

## Verification status at hand-off

| Run | Scope | Result |
| --- | --- | --- |
| Full run 08:53–09:00 (mixed build) | 37 tests | 30 passed / 7 failed (all 7 explained/fixed as test issues above) |
| Targeted run2 (02, 05, 08, 09) | 15 tests | 12 passed / 3 failed → 02 6/6, 05 4/4; 08 & 09 fixed and green in run3 |
| Targeted run3 (03, 04, 08, 09) | 15 tests | 14 passed / 1 failed (`found=4 vs 3`, test expectation) → fixed and `all ten` re-verified PASS 09:11; 04 7/7, 08 3/3, 09 2/2 |
| Not re-run after final 09:11 docs build | 01 (4), 06 (7), 07 (1), 03-wish | Green on the 08:58–09:05 build; one clean full run on a frozen build is recommended for a definitive 37/37 |

Actual app bugs found: none blocking in load/diagnostics, XSS/text safety, maker page, dialogs, 10 eggs, gesture logic, fake camera, mobile, or reduced motion. Only BUG-1 (console noise) is user-observable; BUG-2 is a testability gap.

## Not explicitly covered (honest gaps)
- Stage-note onboarding visibility after entry (layout smoke implicitly tolerates it).
- Whispers queued until modals close (no assertion on whisper ordering/timing).
- Gesture runtime-error path (`onStatus error` → `active=false`, gesture button retries) — fake camera reaches `ready`; error/retry not forced.
- Reset clearing circle exploration (unit-level expectation; E2E reset test checks progress/wish/envelope/palette, not `visitedSectors`).
- `og.jpg` social image not requested by the local page (absolute og:image URL); `docs/og.jpg` was added by the lead at 08:56/rebuild.
