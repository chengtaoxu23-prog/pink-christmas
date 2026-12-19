# Pink Christmas · 一棵只为你亮的树

> 把一棵树，送给一个人。

这是一份可以转动的粉色圣诞礼物：横跨夜空的银河、冰面上散开的倒影、一棵由樱花花瓣与金边轻纱组成的圣诞树，还有藏在树上的十个小秘密。

你可以为每一位朋友做一条只属于 TA 的链接。TA 打开后会先看到一张写着名字的封面，拆开礼物，先读到留言，看花瓣拼成名字，再看花雨聚成树。将鼠标或双指对准想看的高度，就能放大细看、点亮挂饰；如果 TA 愿意，还可以抬起手，用「隔空手势」在空气里转动这棵树。

没有账号，没有后端，没有安装包。它只是几页静态文件，和一句想认真说的话。

---

## 链接

本分支的演出规格见 [DESIGN.md](DESIGN.md)。运行 `npm run build` 和 `npm run serve` 即可在本机预览。下方公网链接对应已部署版本，可能与本分支不同。

- **礼物页**：https://chengtaoxu23-prog.github.io/pink-christmas/
- **制作页**：https://chengtaoxu23-prog.github.io/pink-christmas/maker.html
- **GitHub 仓库**：https://github.com/chengtaoxu23-prog/pink-christmas

直接打开不带参数的礼物页也能看，只是会使用默认的称呼、署名与祝福语。个性化的名字与留言通过链接里的 `to`、`from`、`msg` 参数带过去。

---

## 送出一份专属礼物

1. 打开**制作页**（https://chengtaoxu23-prog.github.io/pink-christmas/maker.html）。
2. 填三个字段：
   - **送给谁**：TA 的名字或称呼，最多 **20** 个字；会出现在封面和浏览器标题上。
   - **署名**：你希望 TA 看到的名字，最多 **20** 个字。
   - **想说的话**：最多 **200** 个字，可以换行；生成时会整理多余的空行。
3. 右侧（手机上是下方）的**实时预览**会同步显示 TA 将看到的样子。
4. 点「**生成礼物链接**」。如果链接偏长（超过 1800 字符），页面会提醒你把留言精简一些，免得被聊天软件截断。
5. 点「**复制链接**」，发给那个人；也可以先点「**打开预览**」自己确认一遍。

每一位朋友都可以单独生成一条链接——换一个名字、换一句话，就是另一份礼物。整个生成过程都在你的浏览器里完成：不用注册、不用登录，内容也不会被发送到任何服务器。

链接里的名字和留言会以 URL 参数（`to`、`from`、`msg`）的形式出现在地址里，拿到链接的人都能看到（URL 编码不是加密）。所以别把太私密的内容写进去。

---

## 拆开礼物

打开礼物链接后，会先看到一张封面：写着 TA 的名字、一句轻轻的问候，和一枚「**拆开礼物**」按钮。点一下，树就为你亮起来。

### 用手、鼠标或键盘看这棵树

- **拖动**：旋转这棵树，看看它的背面和每一面。
- **滚轮 / 双指捏合**：拉近、推远。
- **轻轻点发亮的挂饰**：树上有一些比别处更亮的挂饰，点一下，它们会回应你；鼠标移到发亮的地方，指针会变成小手。键盘用户也可以按 `Tab` 找到它们，再按 `Enter` 触碰。
- **右上角的圆形箭头**：回到正面视角。
- **键盘（桌面端）**：方向键旋转与俯仰，`+` / `-` 缩放，`R` 回到正面；`Esc` 关闭弹窗。
- **手机**：单指拖动、双指缩放。所有操作都不需要摄像头。

### 隔空手势（可选，需要摄像头）

想用另一种方式看树，点底部的「**隔空手势**」。

1. 第一次会先看到一段说明（三招手势 + 隐私说明；如果页面认出你在微信内置浏览器里，会额外提醒如何「在浏览器打开」）。
2. 点「**打开摄像头**」，浏览器会询问摄像头权限；允许之后，把手举到画面里。
3. 面板里会出现你的摄像头画面、实时手部骨架和当前手势提示。第一次开启需要从本站加载手势识别运行时与约 8 MB 的模型（合计约 23 MB），会显示加载进度；同一页面里再次开启会快很多。

几个基本手势：

- **张开手掌移动**：像隔空抓住这棵树一样，左右移动来转动它。
- **食指指向挂饰，停一下**：星形光标在挂饰上停留约 0.8 秒（默认灵敏度）即可触碰。
- **拇指和食指捏住并保持，整只手上下移动**：抬高拉近，放低推远。

面板里还有**灵敏度**三档（稳一点 / 标准 / 灵敏）、折叠与关闭按钮。关闭面板、切到后台或离开页面时，摄像头会被释放。面板底部写着：「还有几个小动作，藏在线索里。」

小提示：

- 手势模式在 **Safari / Chrome** 的 **HTTPS** 页面上体验最好；本地 `http://127.0.0.1:4173` 也被浏览器视为安全上下文，所以本地预览同样可用。
- **部分 App 的内置浏览器（例如微信）可能禁用摄像头或 WebAssembly**。如果点开摄像头没有反应，请点右上角菜单，选择「在浏览器打开」，换到系统浏览器再试。页面检测到微信内置浏览器时会给出提示。
- 如果摄像头权限被拒绝，可以在浏览器地址栏的站点设置里重新允许，再点一次「隔空手势」；没有找到摄像头、摄像头被其他应用占用、模型加载失败等情况，页面都会显示对应的中文说明。
- 手势只是锦上添花：**不用它，触控、鼠标与键盘体验也完整可用**，而且永远不会要求摄像头。

**隐私**：只有在你亲手点开「隔空手势」，并在说明里点「打开摄像头」、允许权限之后，浏览器才会打开摄像头。摄像头画面只在你的设备上用于识别，**不会上传、录制或保存**。手势识别由 MediaPipe 在设备本地完成。MediaPipe 运行时带有可选的性能指标上报，本站点已通过同源网络守卫和 Content-Security-Policy 将其拦截，页面不会向任何第三方发起请求。详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

### 声音

音乐不会在打开页面时突然响起——浏览器不允许没有交互的自动播放。点下「拆开礼物」之后（如果你没有静音），原创的八音盒圆舞曲才会轻轻开始。封面上的「音乐 · 开 / 关」与页内右上角的喇叭按钮都可以随时静音，静音偏好会记在这台设备上。

所有声音都由 Web Audio 实时合成：一段原创的 F 大调、3/4 拍、80 BPM、16 小节循环的八音盒圆舞曲，加上轻巧的提示音与铃声。没有音频文件，也没有使用任何现成旋律。

### 十个小秘密（不剧透）

树上藏着十个小秘密。它们有的藏在发亮的挂饰里，有的藏在一个动作里，有的藏在你多看它一眼的地方。

**这里不会告诉你它们分别是什么——线索都在底部的「小秘密」里。**

- 点底部的「小秘密」，可以看到十条谜语式的线索，以及已经找到的数量（例如 `3 / 10`）；找到之前只显示谜面和“？？？”；找到之后，对应的线索会被点亮，名字才会亮出来。
- 进度只保存在这台设备上，并且按「送给谁」的名字区分：同一个浏览器里，给不同的人准备的礼物互不打扰。
- 面板底部有「重新开始」：需要**点两次确认**（第二次会变成「再点一次确认」），清空当前收礼人的进度与本机保存的文字记录，把树恢复到初始状态。静音偏好与手势灵敏度不受影响。
- 不必一次找齐。偶尔路过，发现一个，就很好。

### 进度、隐私与常见问题

**我的进度存在哪里？**

进度、本机保存的文字记录、静音偏好与手势灵敏度都放在浏览器的 `localStorage` 里，只在这台设备、这个浏览器、这个站点下有效。换设备、换浏览器、使用无痕窗口或清理浏览器数据，都会让进度回到初始状态。

**为什么对方打开没有看到我的名字？**

- 请确认发出去的是「生成礼物链接」得到的完整链接（带 `?to=...&from=...&msg=...`），而不是制作页地址。
- 部分聊天软件会截断过长的链接（尤其是末尾的 `msg`）。链接超过 1800 字符时制作页会提醒；可以把留言精简一点，或把完整链接放在备忘录、邮件里发送。
- 分享到聊天软件时，链接预览卡片用的是页面固定的标题、描述与 `og.jpg`，不会显示名字或留言；名字要等对方点开页面后才会出现。

**可以在微信里直接用手势吗？**

触控、点击、缩放都可以。隔空手势取决于微信内置浏览器是否允许摄像头与 WebAssembly；如果不行，请让对方点右上角「在浏览器打开」，用 Safari 或 Chrome 打开礼物链接。

**可以修改已经发出去的链接吗？**

不能直接修改。名字、署名和留言都编码在链接里，想改内容就重新生成一条新链接；旧链接仍然指向旧内容。如果送给谁的名字没变，同一台设备上的进度会按名字继续保留；改了名字则会被当成另一位收礼人。

**可以知道谁打开过、看到哪里了吗？**

不能。这里没有账号、没有后端，页面自身也没有统计脚本，更没有「已读」回执。

**礼物会过期吗？**

不会主动过期。只要 GitHub Pages 还在发布这个仓库，链接就会一直有效；如果之后改名、换仓库或绑定自定义域名，记得同步更新已经发出去的链接。

**链接里的内容安全吗？**

- `to`、`from`、`msg` 都被当作**纯文本**处理：先做 NFC 规范化、去掉控制字符、整理空白，再按上限截断（20 / 20 / 200 字符），最后用 `textContent` 写入页面，不会被当成 HTML 执行。
- 它们会出现在 URL 里（URL 编码不是加密），任何拿到链接的人都能看到。
- 本项目没有账号、没有后端、没有数据库、没有 Cookie，也没有接入统计脚本；页面需要的字体、脚本、模型与图像都随站点发布，不依赖外部 CDN。页面通过同源请求守卫与 CSP 禁止跨域网络请求，MediaPipe 运行时自带的指标上报也已被拦截。
- 为了不被搜索引擎收录，礼物页与制作页都带有 `<meta name="robots" content="noindex, nofollow">`，`robots.txt` 也禁止所有爬虫抓取；这里没有 sitemap，也不打算被搜到。

---

## 给开发者

### 技术栈

- **纯静态站点**：原生 HTML + CSS + JavaScript ES Modules，没有前端框架；页面只加载构建好的静态文件。
- **Three.js 0.187.0**：程序化建模的粉色圣诞树、挂饰、雪与 bloom 后期、环境光；没有外部模型或贴图。
- **MediaPipe Tasks Vision 1.4.0**（`@mediapipe/tasks-vision`）：手势识别。运行时、WASM 与模型全部自托管在 `assets/gesture/`，不使用 CDN；`GestureService` 懒加载，只有点开隔空手势才会下载。
- **Web Audio API**：原创八音盒圆舞曲与全部音效实时合成，没有音频文件。
- **Canvas 2D**：程序化粒子特效，全部由代码绘制，没有位图素材。
- **构建与测试**：esbuild 0.25.10 打包；Node 内置测试运行器做单元测试；Playwright 1.54.2 做端到端测试与跨浏览器核对；`@axe-core/playwright` 做无障碍审计。
- **字体**：Cormorant Garamond（本地 woff2，SIL OFL 1.1）；中文使用系统字体栈。

### 本地开发

需要 **Node.js 20 或更高版本**（开发环境在 Node 26 下验证；仓库目前没有在 `package.json` 中声明 `engines` 字段）。

```sh
cd pink-christmas
npm install          # 安装全部开发依赖（运行时库也在 devDependencies 中，构建时打包或复制）
npm run build        # 构建到 docs/
npm run serve        # 预览构建产物：http://127.0.0.1:4173/
```

- `npm run build` 会先**清空 `docs/`**，再重新生成：把 `src/main.js`、`src/maker.js` 打包到 `docs/assets/`（含共享 chunk、CSS、带哈希的字体），复制 `index.html`、`maker.html`、`favicon.svg`、`robots.txt`、`og.jpg`（若根目录存在）、`third-party/`，以及 `assets/gesture/` 下的运行时、WASM 与模型。
- 整个 `docs/` 约 27 MB（本次核对）：其中约 24 MB 是 `assets/gesture/` 的 WASM 与模型，约 2 MB 是随附的许可文本，其余是脚本、样式、字体与分享图。这样换来的是手势识别完全自托管、不依赖外部 CDN。
- `npm run serve` 只提供 `docs/`，不监听源码变化；改完源码记得重新 `npm run build`。它默认绑定 `127.0.0.1:4173`，可以用 `PORT=4181 npm run serve` 换端口，并设置 `cache-control: no-store`。
- 制作页的本地地址是 `http://127.0.0.1:4173/maker.html`；在本地生成的链接会指向 `http://127.0.0.1:4173/...`，部署后则会自动指向正式地址，不需要改代码。
- 若 `assets/gesture/` 缺少 `vision_bundle.mjs`、`wasm/` 或模型，构建脚本会静默跳过缺失项，手势模式到运行时会报「手势识别模型没能加载」。改动资源后可以检查 `docs/assets/gesture/` 是否齐全。

### 测试

```sh
npm run test:unit    # Node 内置测试运行器：node --test tests/unit/*.test.mjs
npm run test:e2e     # Playwright：playwright test
npm test             # 先单元测试，再端到端测试
```

- **单元测试**（`tests/unit/`）：覆盖音频合成、手势关键点数学、相机控制器等纯逻辑；当前 119 个用例全部通过（在 Node 26.13.1 下核对，以你本机实际运行结果为准）。
- **端到端测试**（`tests/e2e/`，配置在 `playwright.config.mjs`）：共 **37** 个用例，覆盖封面进入、场景拖拽/缩放/重置、十个小秘密与进度持久化、个性化链接与文本安全、制作页、弹窗、合成手势帧、假摄像头冒烟、移动端布局与 reduced-motion 等。已知问题（MediaPipe 的 INFO 日志、`feedGesture` 测试钩子的限制、并发运行下的偶发 flake）与逐项覆盖/运行记录见 [`tests/e2e/BUG_REPORT.md`](tests/e2e/BUG_REPORT.md)。通常先构建再跑：

  ```sh
  npm run build && npm run test:e2e
  ```

  - 配置会通过 `webServer` 自动启动 `node scripts/serve.mjs`（`127.0.0.1:4173`，`reuseExistingServer: true`，已有服务会被复用），所以一般不需要手动另开预览服务；`docs/` 仍需先构建好。
  - **先构建一次再跑，不要并发**：请单独完成一次 `npm run build`，然后只运行一轮 `npm run test:e2e`；测试运行期间不要重建 `docs/`，也不要同时开另一轮 Playwright，混合构建会造成偶发失败。
  - 端口冲突时可用 `E2E_PORT` 或 `PORT` 换端口；也可以设置 `E2E_BASE_URL` 指向一个已经构建好的站点地址（此时配置不再启动 `webServer`）。默认使用 2 个 worker，可用 `E2E_WORKERS=1` 强制串行。
  - 测试使用**系统 Chrome**（`channel: 'chrome'`，无头模式），不下载额外浏览器；WebGL 场景的 Chromium 参数包含 `--use-angle=metal`、`--enable-webgl`、`--ignore-gpu-blocklist`，并带 `--autoplay-policy=no-user-gesture-required`。假摄像头用例会另开 Chrome，带 `--use-fake-device-for-media-stream`、`--use-fake-ui-for-media-stream` 并授予摄像头权限；它依赖 `docs/assets/gesture/` 里已构建好的本地模型。
  - 一般不需要额外环境变量；测试报告、trace 与失败截图输出到 `/tmp/pinkshots/`（`outputDir` 为 `/tmp/pinkshots/playwright-artifacts`，截图仅在失败时保留），不提交进仓库；通过用例的截图证据也会写到 `/tmp/pinkshots/e2e-*.png`。
  - 测试页面支持 `?test=1&quality=high` 等调试参数（见下文）；手势逻辑可以不开摄像头，用 `window.__giftTest.feedGesture()` 直接喂帧。

- **另外几个手工校验脚本**（不在 `npm` scripts 里；同样需要先 `npm run build` 并让站点在本地可访问）：

  - 无障碍审计：`node tests/a11y/axe-audit.mjs`（可用 `A11Y_BASE_URL` 指向已有站点；原始结果与截图写到 `/tmp/pinkshots/a11y`）。
  - 跨浏览器冒烟：`node tests/cross-browser/verify.mjs webkit` 或 `node tests/cross-browser/verify.mjs firefox`（需要已安装对应的 Playwright 浏览器；结果写到 `tests/cross-browser/results-<engine>.json` 与 `/tmp/pinkshots/cross-<engine>-*.png`；仓库里带了一份 `results-webkit.json` 供参考）。
  - 手势压力模拟：`node tests/gesture-sim/run.mjs`（可加场景名，例如 `open,pinch`；证据写到 `/tmp/gesture-sim`）。

### 调试参数与测试钩子

- `?quality=high|medium|low`：强制渲染档位。默认会根据设备内存、核心数、是否触屏自动选择，并在运行中根据帧率自适应降档；`prefers-reduced-motion` 会关闭自动旋转与大部分动效。
- `?test=1`：测试模式。默认以 `high` 画质启动，并暴露 `window.__giftTest`（`enter()`、`activatePick()`、`trigger()`、`triggerAction()`、`feedGesture()`、`getGestureState()` 等）。**仅供 Playwright 与本地调试使用**，生成的分享链接不要带这个参数。
- `?to=...&from=...&msg=...`：正常个性化参数。`?test=1` 与它们可以组合，例如 `/?test=1&to=小满&from=阿许&msg=...`。
- 手势逻辑可以不开摄像头测试：`window.__giftTest.feedGesture({ label, score, landmarks, aspect, now })` 直接喂入识别帧，配合 `getGestureState()` 观察光标、停留进度与姿态。

### 发布到 GitHub Pages

站点由 `docs/` 提供，Pages 来源设为 `main` 分支的 `/docs` 即可。大致流程：

1. 在 `pink-christmas/` 下构建并检查：

   ```sh
   npm install
   npm run build
   ```

2. 在 GitHub 创建仓库 `chengtaoxu23-prog/pink-christmas`（免费版 GitHub Pages 通常要求公开仓库；若希望源码不公开，请确认你的 GitHub 方案支持私有仓库 Pages，或只把 `docs/` 发布到单独的仓库）。
3. 提交并推送 `main`。**`docs/` 是构建产物，需要一并提交**；`node_modules/` 已在 `.gitignore` 中忽略，不要提交。建议本地至少确认 `docs/index.html`、`docs/maker.html`、`docs/favicon.svg`、`docs/robots.txt`、`docs/og.jpg`、`docs/assets/` 与 `docs/third-party/` 都存在。
4. 打开仓库 **Settings → Pages → Build and deployment**：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/docs`，保存。

   也可以用 `gh` CLI（仓库须已存在，且本机已 `gh auth login`）：

   ```sh
   gh api --method POST repos/chengtaoxu23-prog/pink-christmas/pages \
     --input - <<'JSON'
   { "source": { "branch": "main", "path": "/docs" } }
   JSON
   ```

   如果这个仓库以前开启过 Pages，把 `--method POST` 换成 `--method PUT`（更新 Pages 配置）。
5. 等 1–2 分钟，访问 https://chengtaoxu23-prog.github.io/pink-christmas/ 与 https://chengtaoxu23-prog.github.io/pink-christmas/maker.html。

注意：

- Pages 只发布 `docs/` 里的内容；根目录的 `README.md` 与 `THIRD_PARTY_NOTICES.md` 不随构建复制（`favicon.svg`、`robots.txt`、`og.jpg`、`third-party/` 会由构建复制进 `docs/`）。部署后可通过 `/pink-christmas/third-party/` 查看 `third-party/README.md` 呈现的来源说明与文件列表，或直接访问 `/pink-christmas/third-party/three/LICENSE`、`/pink-christmas/third-party/mediapipe-tasks-vision/LICENSE` 等文件；本地 `npm run serve` 不做目录索引，直接访问具体文件路径即可。
- 之后每次改动源码、文案、样式，或者新增 `og.jpg`、`favicon.svg`、`robots.txt`，都要重新 `npm run build` 并提交 `docs/`。
- 页面默认 `noindex, nofollow`，`robots.txt` 也全部 `Disallow: /`；这是有意为之，方便把礼物只分享给想分享的人。

### 更新链接、文案与个性化

- **制作页生成的链接**：`src/maker.js` 使用 `new URL('./', location.href)` 与 `makeGiftUrl()`，始终保留当前目录。所以无论部署在 GitHub Pages 子路径还是自定义域名下，制作页都不用改代码；改仓库名、换域名也一样。
- **硬编码的公开链接**：`index.html` 里的 `<meta property="og:url">` 与 `<meta property="og:image">` 目前写死为 `https://chengtaoxu23-prog.github.io/pink-christmas/` 与 `.../og.jpg`；本 README 的地址也是硬编码的。如果仓库地址或域名变化，请同步修改这两处元信息与本文件中的链接。
- **默认称呼、署名、留言与长度上限**：在 `src/config.js` 的 `DEFAULTS` 与 `LIMITS`。`maker.js` 会用 `DEFAULTS` 覆盖输入框占位符，但 `index.html`、`maker.html` 的静态首屏文案里也写着默认值（如「最特别的你」「一个想给你惊喜的人」），改默认值时要一起检查。
- **页面标题与描述**：`index.html` 的 `<title>`、`description`、OG 标签，以及 `maker.html` 的 `<title>` 与描述。
- **分享卡片图**：根目录的 `og.jpg`（当前为 1200×630）会由 `npm run build` 复制到 `docs/og.jpg`；替换它时建议保持 1200×630 左右。不存在时构建会跳过，不影响站点运行。
- **十个小秘密的文案、线索与台词**：集中在 `src/config.js` 的 `EGGS` 等文案常量与 `src/experience/EggDirector.js`。README 有意不剧透具体内容。
- **视觉与布局**：`src/styles/app.css`（礼物页）与 `src/styles/maker.css`（制作页）；页面结构与无障碍标签在 `index.html`、`maker.html`；交互入口与手势映射在 `src/main.js`。
- **字体与图标**：字体在 `assets/fonts/`（升级 Cormorant Garamond 时记得同步 `OFL-CormorantGaramond.txt` 与 `third-party/cormorant-garamond/LICENSE`）；站点图标是 `favicon.svg`。

### 重置进度与本地数据

- **界面重置**：底部的「小秘密」→「重新开始」，点两次确认。会清空当前收礼人的进度与本机保存的文字记录，并恢复树的初始状态；不会动静音偏好与手势灵敏度。
- **手动清理**：浏览器 DevTools → Application → Local Storage → 删除以下键，或直接清除本站数据：

| localStorage 键 | 内容 |
| --- | --- |
| `pinkmas.progress.v1.<recipientKey>` | 十个小秘密的进度（已找到的项目与相关子进度） |
| `pinkmas.wish.v1.<recipientKey>` | 本机保存的文字记录（会随界面重置一并清除） |
| `pinkmas.sound.v1` | 静音偏好：`'on'` / `'off'`，缺省为开 |
| `pinkmas.gesture.sensitivity.v1` | 手势灵敏度：`1` / `2` / `3`（稳一点 / 标准 / 灵敏），缺省为 `2` |

- `<recipientKey>` 来自 `src/config.js` 的 `recipientKey(to)`：对清理后的「送给谁」小写后做一个非加密短哈希。它只用于区分收礼人，不用于安全用途；改名字会被当作另一位收礼人，仅大小写不同则视为同一位（计算前会先转成小写）。
- 进度按收礼人名字隔离，因此同一个浏览器可以分别保留送给不同人的进度；但这份「分别」只在本机有效，不会跨设备同步。

### 自定义域名

如果以后想绑定自己的域名：

- 在仓库根目录准备 `CNAME`（内容为你的域名，例如子域名 `xmas.example.com`：把 DNS 的 CNAME 记录指向 `chengtaoxu23-prog.github.io`；裸域名按 GitHub 文档配置 A/ALIAS 记录），然后在 Pages 设置里填入自定义域名并启用 HTTPS。
- **注意 `npm run build` 会整体删除 `docs/`**：`CNAME` 需要出现在 `docs/` 里，但目前构建脚本不会自动复制它。做法可以是把 `CNAME` 放在根目录并在 `scripts/build.mjs` 的复制清单里加入 `'CNAME'`，或每次构建后手动把 `CNAME` 放回 `docs/CNAME` 再提交。
- 自定义域名下，记得更新 `index.html` 的 `og:url`、`og:image` 以及本 README 中的链接，否则分享卡片仍指向旧地址。
- 制作页生成的链接会自动跟随当前域名，不需要改代码。

### 目录结构

```text
pink-christmas/
├── index.html                礼物页：封面、3D 树、弹窗、手势面板与无障碍结构
├── maker.html                制作页：表单、实时预览、链接生成
├── favicon.svg               站点图标（深莓圆角方块 + 香槟玫瑰四芒星）
├── robots.txt                禁止所有爬虫抓取（配合页面 noindex）
├── og.jpg                    分享卡片图（1200×630，由构建复制到 docs/）
├── playwright.config.mjs     Playwright 端到端测试配置（webServer、Chrome 参数等）
├── src/
│   ├── main.js               礼物页入口：状态、输入、渲染循环、手势到动作的映射
│   ├── maker.js              制作页入口：表单校验、预览、复制、URL 生成
│   ├── config.js             默认文案、长度上限、URL 解析/生成、十个小秘密的线索文案
│   ├── store.js              localStorage 进度、本机文字记录与偏好（按收礼人隔离）
│   ├── audio.js              原创八音盒圆舞曲与全部音效（Web Audio 实时合成）
│   ├── privacy.js            同源 fetch 守卫：拦截跨域请求（含 MediaPipe 指标上报）
│   ├── scene/
│   │   └── ChristmasScene.js Three.js 场景：圣诞树、挂饰、雪、可交互物件与后期
│   ├── view/
│   │   └── ViewController.js 轨道相机、缩放、惯性、自动旋转与重置
│   ├── fx/
│   │   └── ParticleFX.js     2D 粒子特效（全部程序化绘制）
│   ├── gesture/
│   │   ├── GestureService.js 懒加载 MediaPipe、摄像头生命周期、手部骨架与错误码
│   │   └── handMath.js       21 点手部关键点数学与手势姿态判定
│   ├── experience/
│   │   └── EggDirector.js    十个小秘密的编排、进度、持久化与重置
│   ├── ui/
│   │   └── GiftUI.js         封面、弹窗、热点、提示、进度与无障碍 DOM 层
│   └── styles/
│       ├── app.css           礼物页视觉系统
│       └── maker.css         制作页视觉系统
├── assets/
│   ├── fonts/                Cormorant Garamond woff2 子集 + OFL 文本
│   └── gesture/              MediaPipe 运行时、WASM 与 gesture_recognizer.task（自托管）
├── scripts/
│   ├── build.mjs             esbuild 打包 + 静态文件/许可/手势资源复制到 docs/
│   └── serve.mjs             本地静态预览服务器（127.0.0.1:4173）
├── tests/
│   ├── unit/                 Node 内置测试运行器（音频、手势数学、相机控制）
│   ├── e2e/                  Playwright 端到端测试（39 个用例；已知问题见 e2e/BUG_REPORT.md）
│   ├── a11y/                 axe 无障碍审计脚本（@axe-core/playwright）
│   ├── cross-browser/        WebKit / Firefox 跨浏览器冒烟脚本与结果
│   └── gesture-sim/          手势关键点与姿态压力模拟脚本
├── third-party/              第三方许可原文与来源说明（会被复制到 docs/third-party/）
├── docs/                     构建产物：提交到 main，由 GitHub Pages 发布
├── README.md
└── THIRD_PARTY_NOTICES.md
```

### 实现与内容安全说明

- **无后端**：没有服务器代码、数据库、账号或 Cookie。制作链接、读取参数、保存进度全部发生在浏览器里。
- **页面自身无统计**：没有接入任何统计 SDK 或第三方脚本；字体、脚本、样式、模型与图像都同源加载。
- **MediaPipe 指标已拦截**：如[第三方声明](THIRD_PARTY_NOTICES.md)所述，MediaPipe 运行时自带向 Google 发送性能指标的代码（不含摄像头画面）；本站点的 `src/privacy.js` 会拦截所有跨域 fetch，`index.html` 的 CSP 也将 `connect-src` 限制为同源，因此不会实际发出这些请求。
- **用户输入按纯文本处理**：`to` / `from` / `msg` 经 `sanitizeName` / `sanitizeMessage` 处理（NFC 规范化、去控制字符、整理空白、按码点截断，避免把 emoji 截半），再通过 `textContent` 写入页面；没有把用户内容拼进 `innerHTML`。`to` 还会写入 `document.title`，其余用户文本只作为文本节点或属性值使用，同样不会被解析为 HTML。
- **摄像头**：只在用户点击「打开摄像头」后请求；先加载模型，再申请摄像头；关闭面板、页面隐藏或 `pagehide` 时停止轨道并释放摄像头；初始化被中途取消时不会遗留摄像头流。
- **降级**：WebGL 不可用或上下文丢失时会显示说明卡片；未启用 JavaScript 时有 `<noscript>` 提示；`prefers-reduced-motion` 下会限制自动旋转、粒子与动画。
- **无障碍**：跳过链接、原生 `<dialog>`、键盘操作（方向键/`+`/`-`/`R`/`Tab`/`Enter`/`Esc`）、可聚焦的热点、`aria-live` 提示、标签与状态属性，以及按 44px 级别设计的关键触控目标。
- **静态资源与子路径**：页面使用 `./assets/...` 等相对路径，手势资源基于 `document.baseURI` 解析，适配 GitHub Pages 子路径与自定义域名。

### 已知限制

- 隔空手势需要 HTTPS（或 localhost）、可用摄像头与 WebAssembly；部分内置浏览器或旧设备不支持。只识别**单只手**。
- 首次开启手势需要加载约 23 MB 资源（经 GitHub Pages 压缩传输约 10 MB）；部署产物约 25 MB，移动网络下第一次会慢一些。
- 手势识别依赖 MediaPipe 的模型与阈值；光线、背景、手离镜头的距离都会影响识别。灵敏度三档可以缓解，但触控体验始终完整可用。
- 进度只存在本机浏览器，不跨设备同步；清理浏览器数据会丢失进度。
- 页面以中文为主，英文只用于装饰性标题；没有做多语言切换。
- 项目没有声明统一的开源许可（`package.json` 为 `"private": true`）；若要公开复用，请由发布者补充 `LICENSE` 并保留第三方许可原文。

---

## 许可与致谢

- 第三方组件：**Three.js 0.187.0**（MIT）、**MediaPipe Tasks Vision 1.4.0**（Apache-2.0）、**MediaPipe Gesture Recognizer 模型**（Apache-2.0）、**Cormorant Garamond**（SIL OFL 1.1）。完整说明、隐私提示与许可原文位置见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与 [`third-party/`](third-party/)。
- 感谢 Three.js、MediaPipe、Cormorant Garamond 以及所有让这些工具得以开源的人。
- 本站的代码、文案、音乐与视觉素材为原创；除第三方组件外，版权归项目作者所有。

> 愿这个冬天，所有温柔都朝你而来。

_最后核对：2026-12-18。依赖版本以 `package-lock.json` 为准；地址与部署状态以发布者实际配置为准。_
