# third-party/ — 许可原文与来源

这个目录里放的是**原样复制**的第三方许可文本，方便随仓库一起审阅和分发。
请不要手工编辑其中的许可文件；升级依赖后，用 `npm install` 重新生成的
`node_modules/` 再复制一次即可（见文末命令）。

站点自己的代码、文案、音乐与视觉素材不在这个目录的覆盖范围内；总览见仓库根目录的
[`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)。

## 文件清单

| 文件 | 组件 | 版本 | 许可 | 复制来源（`node_modules/` 内） |
| --- | --- | --- | --- | --- |
| [`three/LICENSE`](three/LICENSE) | Three.js | 0.187.0 | MIT | `three/LICENSE` |
| [`mediapipe-tasks-vision/LICENSE`](mediapipe-tasks-vision/LICENSE) | MediaPipe Tasks Vision | 1.4.0 | Apache-2.0 | `@mediapipe/tasks-vision/LICENSE` |
| [`mediapipe-tasks-vision/NOTICE`](mediapipe-tasks-vision/NOTICE) | MediaPipe Tasks Vision | 1.4.0 | Apache-2.0（含第三方声明） | `@mediapipe/tasks-vision/NOTICE` |
| [`cormorant-garamond/LICENSE`](cormorant-garamond/LICENSE) | Cormorant Garamond（经 Fontsource） | 5.2.6 | SIL OFL 1.1 | `@fontsource/cormorant-garamond/LICENSE` |
| [`esbuild/LICENSE.md`](esbuild/LICENSE.md) | esbuild（仅开发/构建） | 0.25.10 | MIT | `esbuild/LICENSE.md` |
| [`playwright/LICENSE`](playwright/LICENSE) | Playwright / @playwright/test / playwright-core（仅开发/测试） | 1.54.2 | Apache-2.0 | `playwright/LICENSE` |

说明：

- Three.js 与 MediaPipe 会随 `docs/` 部署；`esbuild` 和 `playwright` 只在本地开发、构建、
  测试时使用，**不会**进入部署产物。
- `playwright`、`@playwright/test`、`playwright-core` 三个包自带的 `LICENSE` 内容完全相同
  （SHA-256 一致），所以这里只保留一份。
- Cormorant Garamond 的 OFL 文本同时存在于 `assets/fonts/OFL-CormorantGaramond.txt`，与
  `cormorant-garamond/LICENSE` 逐字节一致。
- MediaPipe 的 `NOTICE` 体积较大（约 1.39 MB，26,418 行），原样保留。前 16 行是
  “MediaPipe Tasks Privacy Notice”，后面是 MediaPipe 打包的 Abseil 等第三方组件的许可与
  声明。请连同 `LICENSE` 一起保留。

## 媒体模型文件

`assets/gesture/gesture_recognizer.task` 不在 `node_modules/` 中随包分发，而是单独的
MediaPipe Gesture Recognizer 模型包：

- 官方来源：
  <https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task>
- 文件大小：8,373,440 字节
- SHA-256：`97952348cf6a6a4915c2ea1496b4b37ebabc50cbbf80571435643c455f2b0482`
  （与官方 `float16/1` 文件哈希一致，未做修改）
- 内部包含 `hand_landmarker.task` 与 `hand_gesture_recognizer.task` 两个子模型
  （可用 `unzip -l assets/gesture/gesture_recognizer.task` 查看）
- 许可：Apache-2.0（Google LLC / MediaPipe），与 `mediapipe-tasks-vision/LICENSE` 相同

运行时文件 `assets/gesture/vision_bundle.mjs` 与 `assets/gesture/wasm/*` 均与
`@mediapipe/tasks-vision@1.4.0` 中的对应文件逐字节一致：

| 文件 | SHA-256（与 npm 包一致） |
| --- | --- |
| `assets/gesture/vision_bundle.mjs` | `17897aaa970254b67480e15e574a07eefff881b837e64e686e0b09ccd1db80e6` |
| `assets/gesture/wasm/vision_wasm_internal.js` | `6923fb81cd329cc178bf6431810b075a5318ed82d4727ed0c14b99b4657159bb` |
| `assets/gesture/wasm/vision_wasm_internal.wasm` | `f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3` |
| `assets/gesture/wasm/vision_wasm_module_internal.js` | `046d9379701c7dfe637daa64abfa9a7202b5600ce1ea59a8fed86a57bb7a35e7` |
| `assets/gesture/wasm/vision_wasm_module_internal.wasm` | `14066d89e6339d0a5957754adb33f95e2e8b68a1276183d77dc7125e360cf48f` |

## 刷新许可文本

在 `pink-christmas/` 目录下：

```sh
npm install
cp node_modules/three/LICENSE third-party/three/LICENSE
cp node_modules/@mediapipe/tasks-vision/LICENSE third-party/mediapipe-tasks-vision/LICENSE
cp node_modules/@mediapipe/tasks-vision/NOTICE third-party/mediapipe-tasks-vision/NOTICE
cp node_modules/@fontsource/cormorant-garamond/LICENSE third-party/cormorant-garamond/LICENSE
cp node_modules/esbuild/LICENSE.md third-party/esbuild/LICENSE.md
cp node_modules/playwright/LICENSE third-party/playwright/LICENSE
```

`npm run build` 会把整个 `third-party/` 复制到 `docs/third-party/`，因此部署后可以通过
`/pink-christmas/third-party/three/LICENSE`、`/pink-christmas/third-party/mediapipe-tasks-vision/NOTICE`
等具体路径直接访问这些许可原文（目录本身没有索引页）；仓库根目录的
`THIRD_PARTY_NOTICES.md` 与 `README.md` 不在构建复制清单里。
