# Gesture stress harness report (synthetic hands, no camera)

Task: `task-17` — gesture stress test with synthetic 21-point hands.
Date: 2026-12-18 (America/Los_Angeles). Harness: [`tests/gesture-sim/run.mjs`](run.mjs).
Evidence: `/tmp/gesture-sim/results.json`, `/tmp/gesture-sim/run3.log`, per-frame traces in `/tmp/gesture-sim/traces/`, screenshots in `/tmp/gesture-sim/*.png`.

## Environment & build

- Target: `http://127.0.0.1:4173/?test=1&quality=high` (existing `scripts/serve.mjs`), viewport `1280×800`, system Chrome headless (`channel: 'chrome'`, Metal/WebGL args).
- Build used: latest local build `docs/assets/app.js`, sha256 prefix `54d867278cc80064` (file mtime 09:03:15, newer than all `src/` files; **no rebuild needed**). App source untouched; only writes are under `tests/gesture-sim/` and `/tmp/gesture-sim/`.
- Run: `cd pink-christmas && node tests/gesture-sim/run.mjs` (optional scenario filter: `node tests/gesture-sim/run.mjs open-drag,pinch`).

## Result: 114/116 checks pass, 2 fail (1 UI bug), 4 findings

| Scenario | Result | Key evidence |
|---|---|---|
| `open-drag` | **PASS** (24/24) | Right raw-x sweep: theta `0.160→1.004`; left sweep `-0.767`; up/down tilt changes phi only (`dTheta=0.000`), phi clamps at `1.24`; release → `dragging=false`, pose none, chip `把手举到画面里`, none-frames move theta by `0`; flick: coast `+0.320 rad`, settles with `thetaVel=0`, stable for 300 ms; partial orbit theta `-1.375`, progress `0.333`, not fired; full orbit theta `-6.327` (past 2π), progress `1`, `circle` fired **once**, not re-fired by more drag. |
| `pinch` | **PASS** (13/13) | Raise y 0.72→0.564: zoom `1→0.646`, radius `13.26→8.57` (`≈zoom×base`); lower: clamps exactly `1.4` (radius `18.56`); raise far: clamps `0.58` (radius `7.69`); theta/phi unchanged (`dTheta=0`, `dPhi=0`) at every stage; no drag, cursor hidden, chip `🤏 抬高拉近 · 放低推远`. |
| `pointing-star` | **PASS** (21/21) | Hidden back-side `ball-3` (screen 523,267, `pickAtCenter=null`): 40 point frames → hover `null`, dwell `0.000`, 0 events. Ball-0 dwell reached `0.701` then moving off reset to `0.000` and cleared hover, no activation. Star cursor at `(637,106)` vs star `(636.7,105.9)`; dwell ring `0.041→0.99` monotonic; activation at frame **index 27 / now 32924** = **792 ms** after first cursor frame (`index 3 / now 32132`, dwell `0.041`); wish dialog opens; cursor hidden, pose `none`, hover cleared, `dragging=false`, theta unchanged. While modal open, 16 open + 8 victory + 45 fist + 30 pointing frames were ignored (theta Δ0, no pose, no drag, cursor hidden, only 1 `star` dispatch). |
| `pointing-visible` | **PASS** (13/13) | `ball-0` activates at frame index 27 (now 40924); extra 50 hold frames do not re-trigger (`chip=☝ 已经碰到它了`); moving off clears hover/dwell; `gift-1` activates once (frame index 27, now 44455), progress stored; pointing over the gesture panel: cursor shown, `elementFromPoint` = `.gesture-panel`, no hover/dwell/activation, chip `☝ 用指尖对准挂饰`; hand lost → cursor hidden, hover `null`, no stale pointer. |
| `fist` | **PASS** (9/9) | Short fist (18 frames) and 40-frame fist (1155 ms from pose entry) do not fire; 2 more frames cross 1.2 s → `snow` fires **once** at index 41, found once; 80 more held frames do not re-fire. Rapid release+re-hold (396 ms wall since first fire) → `snow` called, result `false` (2 s director cooldown), found still 1; after 2.1 s cooldown release+re-hold → `snow` result `true`, found still 1. |
| `sensitivity` | **PASS** (5/5) | Level 3: fist pose at index 3, snow at index 34 = 1023 ms (threshold 1000 ms). Level 1: pose at index 5, 49 frames (1419 ms) no fire; 51 frames (1452 ms) fires once. |
| `victory-ily` | **PASS** (10/10) | Victory stable hold → `lights` once, palette rose→champagne, found 1; 80 held frames no repeat; re-entry at +260 ms → `lights:false`, palette unchanged; after 1.3 s → aurora, progress still counted once. ILoveYou → `hearts` once, found 2, hearts found; hold 80 frames no repeat; +180 ms re-entry → `hearts:false`; after 1.4 s replay → `hearts:true`, progress still 2; no cross-triggered actions. |
| `modal-unarmed` | **FAIL** (10/12) | Instrumented test-hook probe (see below). Unarmed handshake itself **PASS**: after Escape, 55 held pointing frames and 16 open-palm frames stale-armored (cursor hidden, pose none, no drag, theta Δ0, dialog stays closed); 165 ms neutral hand not enough; ~264 ms neutral clears unarmed; next pointing works (cursor at frame 3, star re-activates at frame 27, now 102924). Both failures are the stale chip bug **BUG-1**. |
| `lifecycle` | **PASS** (5/5) | Instrumented raw-hook probe. Panel closed/inactive before session; 20 open + 45 pointing + 45 fist + 8 victory + 8 ily frames all ignored: theta unchanged, `dragging=false`, pose none, cursor hidden, hover null, no events, no modal, panel stays hidden. |
| `label-conflict` | **PASS** (4/4 diagnostic) | See **FINDING-2** below; checks document actual label-first behaviour with exact frames. |

No `pageerror`, `console.error`, failed request or HTTP ≥400 occurred in any scenario.

## Bugs & findings

### BUG-1 (Medium/Low, real UI bug): gesture chip stays stale after the wish star opens/closes
- Failing checks: `modal-unarmed` → "gesture chip resets to an idle prompt after the wish dialog closes" and "gesture chip is idle again after the neutral hand clears unarmed"; both got `☝ 停一下 · 许愿星` instead of `把手举到画面里`.
- Cause: [`src/main.js:846`](../../src/main.js#L846) `void eggDirector.trigger(hit)` is fire-and-forget; opening the dialog runs `resetGestureVisuals()` + `gestureUnarmed=true` synchronously in [`gift:modalchange`](../../src/main.js#L235-L248), then `updatePointerDwell` resumes and sets the chip to `☝ 停一下 · 许愿星` at [main.js:852-856](../../src/main.js#L852-L856). `resetGestureVisuals` ([main.js:661](../../src/main.js#L661)) and the unarmed branch ([main.js:929-940](../../src/main.js#L929-L940)) never reset/set the chip, and post-close `none`/unarmed frames skip `updateGestureChipForPose`.
- Repro frames (synthetic `now`, start 32000, step 33):
  1. Point index tip at star `(637,106)` (`screenToImageTarget` → index target `{x:0.5024,y:0.1324}`): frames 1–3 debounce; frame index 3 (`now=32132`) pose `point`, dwell `0.041`, chip `☝ 停一下 · 许愿星`; frame index 27 (`now=32924`) modal opens, chip **`☝ 停一下 · 许愿星`** (not idle), cursor hidden, pose `none`.
  2. `Escape` closes dialog; after 120 ms chip is still `☝ 停一下 · 许愿星`.
  3. Held pointing 55 frames (`now=33033..`), then open palm 16 frames, then neutral hand (`POSE.neutral`) 8 frames (~264 ms, unarmed clears): chip remains `☝ 停一下 · 许愿星` throughout, even with no hand present / input unarmed (`/tmp/gesture-sim/traces/modal-unarmed-afterCloseHeldPointing.json`, `modal-unarmed-afterCloseOpen.json`, `modal-unarmed-rearm.json`).
- Expected: on modal open/reset the chip should be `把手举到画面里` (or the tracking prompt while a hand is visible), and after unarmed clears it should be neutral until a pose/target updates it.
- Suggested fix: call `setGestureChip('把手举到画面里')` (or `updateGestureChipForPose('none', false)`) in `resetGestureVisuals()` / the modal handler, and guard `updatePointerDwell` from writing the point chip after `trigger(hit)` opened a modal; call `updateGestureChipForPose('none', Boolean(metrics))` when unarmed clears.

### FINDING-1 (testability gap, not a production bug): stock `feedGesture` bypasses unarmed and the closed-panel guard
- [`feedGesture` at main.js:1329-1338](../../src/main.js#L1329-L1338) unconditionally sets `gesturePanelOpen=true`, `gestureActive=true`, `gestureUnarmed=false`, `unarmedNeutralSince=0` and unhides the panel.
- Consequence on the unmodified build: after closing the wish dialog, a held pointing hand **re-opens** it — `pointing-star` recorded a second `star` dispatch (`events: [star:false, star]`, `modal.wishOpen=true` after 55 point frames). That is the hook overriding production's unarmed handshake, not production behaviour.
- To verify the two requirements that the stock hook bypasses, the harness uses two **runtime-only, test-hook-only** route patches (disk source untouched; patch diff + hashes recorded, `originalHash=54d867278cc80064`):
  - `unarmed`: removes only `gestureUnarmed=false; unarmedNeutralSince=0` from the hook → production `handleGestureFrame`/modal code verified: no re-open, no drag until a neutral hand is held ≥220 ms, then input resumes.
  - `raw`: hook forwards the frame only → production closed-panel guard at [main.js:910-911](../../src/main.js#L910-L911) verified to ignore all frames while panel closed.
- Recommendation: let the hook preserve existing unarmed state (or accept an option) and expose a way to simulate service-on frames so E2E can cover both paths without runtime patches.

### FINDING-2 (Medium/Low robustness): high-confidence MediaPipe labels override contradicting landmark geometry
`classifyGesturePose` ([main.js:704-731](../../src/main.js#L704-L731)) trusts the mapped label first and only falls back to landmarks when the label is absent/below threshold; only pinch is landmark-derived. Observed with exact synthetic frames (`label` forced, score 0.95):
1. **Pointing landmarks + `Open_Palm` label** → pose `open`, chip `✋ 正在转动`, `dragging=true`, theta `0.160→0.842` over 12 frames (`now 120033..120396`). A pointing hand mislabeled `Open_Palm` rotates the view instead of pointing/dwelling.
2. **Open-palm landmarks + `Victory` label** → pose `victory`, chip `✌️ 换一种光`, palette `champagne`, `lights:true` (8 frames, start 121000).
3. **Pointing landmarks + `Closed_Fist` label** → pose `fist`; snow fires at frame index 41 (`now=123386`) — a pointing hand triggers snow after ~1.2 s.
- Likely intentional "label-first, landmarks as pinch/fallback" design, but it is a wrong-gesture risk whenever MediaPipe misclassifies (e.g. relaxed pointing read as `Open_Palm`, pointing read as `Closed_Fist`). Suggested hardening: require matching landmark evidence before accepting the label (`open` ⇒ `metrics.openPalm`; `victory` ⇒ `metrics.victory`; `ily` ⇒ `metrics.ily`; `fist` ⇒ `metrics.fist`; `point` ⇒ `metrics.pointing`), and fall back to landmark classification when they disagree.

## Covered & verified clean
- Open-palm direction (mirrored x: raw-x+ → theta+; y+ → phi−), phi clamp, drag end on pose leave, no drag on none frames, flick inertia coast + settle, partial vs full 360 orbit (circle egg once).
- Pinch zoom direction, both clamps, smooth radius tracking, zero rotation/drag.
- Pointing dwell ring, ~0.8 s timing, single activation, cancel-on-move-away, hidden/back-side blocking (`ball-3`, `gift-2`, `bell`, `ball-4..6` all `pickAtCenter=null`), UI-blocked cursor over `.gesture-panel`, hover lifecycle, no stale pointer after hand loss.
- Fist timing/thresholds at sensitivity 1/2/3, once per hold, wall-clock cooldown suppression and replay.
- Victory/ILoveYou once-per-stable-pose, wall-clock cooldown suppression, replay without duplicate progress.
- Modal pause (no drag/pose/cursor/hover/actions behind dialog) and unarmed handshake under instrumented hook; closed-panel guard under raw hook.
- No JS/console/network errors across all 10 scenarios.

## Files
- [`tests/gesture-sim/run.mjs`](run.mjs) — scenario runner, checks, findings, JSON + trace output to `/tmp/gesture-sim`.
- [`tests/gesture-sim/sim.mjs`](sim.mjs) — Chrome session, diagnostics, state/scene readers, runtime hook patches.
- [`tests/gesture-sim/hand.mjs`](hand.mjs) — synthetic 21-point hand builder, poses, synthetic/realtime frame feeder, mirror mapping helpers.
- [`tests/gesture-sim/REPORT.md`](REPORT.md) — this report.
