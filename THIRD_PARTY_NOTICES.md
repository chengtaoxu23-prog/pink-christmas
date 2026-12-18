# 第三方组件与许可声明 · Third-Party Notices

Pink Christmas（「一棵只为你亮的树」）的礼物页、制作页与构建产物使用了下列第三方组件。
这些组件的版权归各自作者所有，并分别按下列许可使用。

本项目原创的代码、文案、音乐、视觉设计与图标不在这些许可的覆盖范围内：`index.html`、
`maker.html`、`src/`、`favicon.svg` 与页面文案均为本项目创作（`assets/fonts/` 中的
Cormorant Garamond 字体除外），除另有说明外，版权归项目作者所有。

> 本文件是便于阅读的汇总说明，不构成法律意见。若本文件与 `third-party/` 中的许可原文
> 不一致，以许可原文为准。许可原文由 `npm install` 后的 `node_modules/` 原样复制而来；
> 每个文件的来源、版本与 SHA-256 见 [`third-party/README.md`](third-party/README.md)。

## 一、随站点发布（包含在 `docs/` 产物中）

| 组件 | 版本 | 许可 | 在项目中的用途 | 许可原文 |
| --- | --- | --- | --- | --- |
| **Three.js** | 0.187.0 | MIT | 3D 场景与渲染：圣诞树、挂饰、礼物盒、雪、bloom 后期、环境光与几何工具 | [`third-party/three/LICENSE`](third-party/three/LICENSE) |
| **MediaPipe Tasks Vision**（`@mediapipe/tasks-vision`） | 1.4.0 | Apache-2.0 | 手势识别运行时：`vision_bundle.mjs` + `wasm/*`，自托管于 `assets/gesture/` | [`third-party/mediapipe-tasks-vision/LICENSE`](third-party/mediapipe-tasks-vision/LICENSE)、[`NOTICE`](third-party/mediapipe-tasks-vision/NOTICE) |
| **MediaPipe Gesture Recognizer 模型**（`gesture_recognizer.task`） | 模型包 `float16/1`（2023-04-26） | Apache-2.0（Google LLC / MediaPipe） | 手势分类与手部关键点识别模型，自托管于 `assets/gesture/gesture_recognizer.task` | 模型包内未附带独立许可文件；随 MediaPipe 以 Apache-2.0 发布，见 [`third-party/mediapipe-tasks-vision/LICENSE`](third-party/mediapipe-tasks-vision/LICENSE) 与 [`NOTICE`](third-party/mediapipe-tasks-vision/NOTICE) |
| **Cormorant Garamond**（经 `@fontsource/cormorant-garamond` 5.2.6 分发） | 5.2.6 | SIL Open Font License 1.1 | 英文标题与装饰字体（4 个 latin woff2 子集，位于 `assets/fonts/`） | [`third-party/cormorant-garamond/LICENSE`](third-party/cormorant-garamond/LICENSE)；同一文本也随字体放在 `assets/fonts/OFL-CormorantGaramond.txt` |

说明：

- `package.json` 中上述运行时依赖同样列在 `devDependencies` 里，原因是它们在构建时被
  打包或复制进 `docs/`；它们**确实会随站点分发**，因此完整列入本节。
- Three.js 以 MIT 许可分发；`three` 包中的 `addons/`（EffectComposer、UnrealBloomPass、
  RoomEnvironment、RoundedBoxGeometry 等）与核心库使用同一许可。
- `assets/gesture/vision_bundle.mjs` 与 `assets/gesture/wasm/*` 和
  `@mediapipe/tasks-vision@1.4.0` 中对应文件逐字节一致。
- `gesture_recognizer.task` 与 MediaPipe 官方模型地址
  `https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task`
  的文件大小（8,373,440 字节）与 SHA-256 完全一致，项目未修改模型；包内包含
  `hand_landmarker.task` 与 `hand_gesture_recognizer.task` 两个子模型。
- MediaPipe 的 `NOTICE` 约 1.39 MB（26,418 行），原样保留：前 16 行为
  “MediaPipe Tasks Privacy Notice”，其后是 MediaPipe 所打包的 Abseil 等第三方组件的
  许可与声明。请与 `LICENSE` 一同保留。

## 二、仅开发、构建与测试期使用（不随站点发布）

| 工具 | 版本 | 许可 | 用途 | 许可原文 |
| --- | --- | --- | --- | --- |
| **esbuild**（含可选平台二进制 `@esbuild/*`） | 0.25.10 | MIT | 打包 JS/CSS、提取字体与静态资源 | [`third-party/esbuild/LICENSE.md`](third-party/esbuild/LICENSE.md) |
| **Playwright**（`playwright`、`@playwright/test`、`playwright-core`） | 1.54.2 | Apache-2.0 | 浏览器端到端测试、无障碍审计、跨浏览器核对与手势压力脚本 | [`third-party/playwright/LICENSE`](third-party/playwright/LICENSE)（三个包许可文本相同，仅保留一份） |
| **@axe-core/playwright**（含传递依赖 **axe-core**） | 4.10.2 / 4.10.3 | MPL-2.0 | 无障碍审计（`tests/a11y/axe-audit.mjs`） | [`third-party/axe-core/LICENSE`](third-party/axe-core/LICENSE)、[`LICENSE-3RD-PARTY.txt`](third-party/axe-core/LICENSE-3RD-PARTY.txt) |
| **Node.js 内置测试运行器**（`node --test`） | 随 Node.js 提供（Node 18+ 起可用；本项目建议 Node 20+） | Node.js 自身许可（MIT 及第三方声明） | 运行 `tests/unit/` 单元测试 | 不随仓库分发，未复制 |
| **fsevents**（Playwright 依赖树中的 macOS 可选包） | 2.3.2 | MIT | 仅本地文件监听 | 不随仓库分发，未复制 |

这些工具只存在于本地 `node_modules/` 与开发流程中，**不会被复制进 `docs/`，也不会随
GitHub Pages 发布**。列出它们是为了让依赖清单保持完整。

## 三、随附的许可原文

所有原文均位于 [`third-party/`](third-party/)，并会在 `npm run build` 时整体复制到
`docs/third-party/`。部署后可通过
`https://chengtaoxu23-prog.github.io/pink-christmas/third-party/` 查看来源说明与文件列表
（GitHub Pages 会把 `third-party/README.md` 呈现为目录页），或直接访问具体文件，例如
`https://chengtaoxu23-prog.github.io/pink-christmas/third-party/three/LICENSE` 或
`https://chengtaoxu23-prog.github.io/pink-christmas/third-party/mediapipe-tasks-vision/NOTICE`。
本地 `npm run serve` 不做目录索引，请直接访问具体文件路径。文件与来源的对应关系、SHA-256
以及刷新命令见 [`third-party/README.md`](third-party/README.md)。

- `third-party/three/LICENSE` — Three.js MIT 许可
- `third-party/mediapipe-tasks-vision/LICENSE` — Apache License 2.0
- `third-party/mediapipe-tasks-vision/NOTICE` — MediaPipe Tasks 隐私声明与捆绑组件声明
- `third-party/cormorant-garamond/LICENSE` — SIL Open Font License 1.1
- `third-party/esbuild/LICENSE.md` — esbuild MIT 许可
- `third-party/playwright/LICENSE` — Playwright Apache-2.0 许可
- `third-party/axe-core/LICENSE` — MPL-2.0（@axe-core/playwright 与 axe-core 共用文本）
- `third-party/axe-core/LICENSE-3RD-PARTY.txt` — axe-core 内置第三方组件声明

## 四、MediaPipe 的隐私与指标上报（本站点已拦截）

`@mediapipe/tasks-vision` 的 `NOTICE` 开头（第 1–16 行）原文如下，复制自随包的
`node_modules/@mediapipe/tasks-vision/NOTICE`：

> MediaPipe Tasks Privacy Notice
>
> Last modified: June 5, 2026
>
> When you use MediaPipe Tasks, processing of the input data (e.g. images, video,
> text) takes place on device, and MediaPipe does not send that input data to
> Google servers. As a result, you can use our MediaPipe Tasks APIs for
> processing data that should not leave the device.
>
> MediaPipe Tasks APIs send metrics about the performance and utilization of the
> APIs in your app to Google. Google uses this metrics data to measure
> performance, usage, debug, maintain and improve the MediaPipe Tasks, as further
> described in our Privacy Policy (https://policies.google.com/privacy).
>
> You are responsible for obtaining informed consent from your app users about
> Google's processing of MediaPipe metrics data as required by applicable law.

要点：

1. **摄像头画面/输入数据在设备本地处理**，按 Google 的说明不会发送到 Google 服务器。
   本项目的 `GestureService` 也不录制、不保存、不上传任何摄像头帧，关闭手势面板、
   切到后台或离开页面时会释放摄像头。页面上「画面只在这台设备上识别，不会上传或保存」
   的说明与此一致。
2. **MediaPipe 会向 Google 发送性能与使用指标**（不是摄像头画面），并提示应用方需按
   适用法律取得用户知情同意。本项目自身没有账号、后端、Cookie 或统计脚本，但
   `@mediapipe/tasks-vision@1.4.0` 的 `vision_bundle.mjs` 中确实包含指标上报逻辑：
   在持续推理约 30 秒后开始累积统计，约每 60 秒（以及关闭识别器时）向
   `https://odml.pa.googleapis.com/v1/log` 发送一次性能指标（若不加拦截，实际是否成功发送
   取决于运行时配置、网络环境与浏览器策略）。
3. **本站点已主动拦截这类指标请求**：`src/privacy.js` 中的同源 fetch 守卫会让
   `vision_bundle.mjs` 发出的所有跨域请求得到空响应（不做真实网络传输），`index.html`
   的 Content-Security-Policy 同时把 `connect-src` 限制为同源。模型、WASM、字体等
   必要资源全部通过同源请求加载，因此拦截不会影响隔空手势。摄像头画面与指标均不会
   发送到 Google。
4. 不使用「隔空手势」时，页面不会加载 MediaPipe，也不会触发该请求。

## 五、原创内容与项目许可

- 本项目为个人礼物项目，`package.json` 标记为 `"private": true`，仓库目前**没有**声明
  统一的开源许可；如果公开仓库并希望他人复用，发布者可自行补充 `LICENSE`。
- 未使用任何第三方图片、音频、视频或现成旋律：3D 场景、粒子、转场、图标与音乐
  （原创八音盒圆舞曲，由 Web Audio 实时合成）均为本项目原创或程序化生成。
- `favicon.svg` 与页面文案为原创；英文装饰字体 Cormorant Garamond 的许可见上。
- 若转载或再分发本项目的页面，请保留本文件与 `third-party/` 中的许可原文。
- 测试与校验脚本（`tests/e2e`、`tests/a11y`、`tests/cross-browser`、`tests/gesture-sim`）只在本地
  开发时运行，不会进入 `docs/`；它们用到的 Playwright 与 axe-core 许可见上表及 `third-party/`。

---

_最后核对：2026-12-18；依赖版本以 `package-lock.json` 为准。_
