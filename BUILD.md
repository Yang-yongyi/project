# BUILD · 从源数据到可玩版本

本作由 **LetsGal Studio** 制作并导出。**LetsGal 是第三方非开源引擎**：
本仓库不包含其源代码，只包含它导出的官方运行时（`player-static/`、`extensions/`、`ui/`）
以及作者创作的 `src/` + `assets/`。

> 作者已**购买 LetsGal 的使用权与发布权限**，随包分发与公开演示在授权范围内。
> 本项目原创内容的许可见 [LICENSE](LICENSE)（CC BY-NC 4.0），第三方声明见 [NOTICE.md](NOTICE.md)。

仓库里的 `src/` + `assets/` 就是"装配一份可玩版本"所需的全部作者输入。

---

## 1. 构建信息（导出版自带）

| 项 | 值 |
|---|---|
| 游戏 ID | `5e076916-cdcb-43d2-a530-54855985ccea` |
| 引擎版本 | `1.0.0` |
| 版本号 | `1.0.0` |
| 构建 ID（桌面端） | `2026-12-09T03:36:51.146Z-0e96a5` |
| 构建 ID（网页端） | `2026-12-09T05:15:11.031Z-cb031a` |
| 分辨率 | 1920 × 1080（16:9） |
| 外壳 | Electron `41.1.1`（win32 / darwin-x64 / darwin-arm64） |
| 入口章节 | `开始` |

### 1.1 五个平台包

| 文件 | 平台 | 内容 |
|---|---|---|
| `门内的春天-1.0.0-win32.zip` | Windows x64 | `门内的春天.exe` + `resources/` |
| `门内的春天-1.0.0-darwin-arm64.zip` | macOS Apple 芯片 | `门内的春天.app` |
| `门内的春天-1.0.0-darwin-x64.zip` | macOS Intel | `门内的春天.app` |
| `门内的春天-1.0.0-android.zip` | Android | `门内的春天-1.0.0-debug.apk`（调试签名） |
| `门内的春天-1.0.0-web.zip` | 浏览器 | `assets/` + `web/`，见 §3 C |

## 2. 源数据 ⇄ 运行时目录的对应关系

导出包里的目录结构，和本仓库是一一对应的：

| 运行时（导出包） | 本仓库 | 说明 |
|---|---|---|
| `resources/app/web/resources/chapters/*.json` | `src/chapters/*.json` | 13 个章节的演出数据（**改剧情就改这里**） |
| `resources/app/web/resources/meta.json` | `src/meta.json` | 角色、场景、变量、UI 预设 |
| `resources/app/web/resources/manifest.json` | `src/manifest.json` | **章节播放顺序** + 资源哈希映射 |
| `resources/app/web/config.json` | `src/config.json` | 分辨率、窗口、光标、自动存档 |
| `resources/app/web/resources/images/` | `assets/images/` | 背景 / 立绘 / 差分 / 特效 |
| `resources/app/web/resources/audio/` | `assets/audio/` | BGM / SE |
| `resources/app/web/resources/fonts/` | `assets/fonts/` | 字体 + 许可证 |
| `resources/app/web/resources/gallery-thumbnails/` | `assets/gallery-thumbnails/` | 鉴赏缩略图 |

## 3. 三种"重新出一版"的方式

### A. 用 Studio 工程（最正规，需原始工程文件）

1. 用 LetsGal Studio 打开工程；
2. 确认章节顺序（`章节 → 顺序`，对应 `manifest.chapters`）；
3. 导出 → Windows (x64)；
4. 得到 `门内的春天/` 目录，打 zip 后上传到 Releases。

### B. 只有导出包（当前情况）：直接改数据后重新打包

因为章节数据是明文 JSON，**不用 Studio 也能做小改**：

1. 解压导出包，或直接在本仓库改 `src/*.json`；
2. 把改后的文件覆盖回
   `resources/app/web/resources/chapters/…`、`meta.json`、`manifest.json`；
3. 重新打 zip（保留目录结构，`门内的春天.exe` 与 `resources/` 同级）；
4. 上传 Releases。

> ⚠️ 改完 `chapters/*.json` 后 `manifest.json` 里的 `hash` / `size` 会过期。
> 当前播放器**不校验**这两个字段（`ChapterLoader` 只做 `fetch + JSON.parse`），
> 所以不改也能跑；但如果要交给校验更严的构建，请用 Studio 重新导出。

### C. 网页版（本仓库已内置，GitHub Pages 直接跑）

仓库根目录本身就是一份可运行的网页版：

```
<仓库根>/
├─ index.html            ← 入口（config.json 里 assetsUrl = "./assets/"）
├─ config.json
├─ player-static/        ← 播放器内核（LetsGal 官方构建产物，第三方非开源）
├─ extensions/           ← 扩展（.mjs，需要正确的 MIME；同样是 LetsGal 产物）
├─ ui/                   ← 默认 UI 布局
└─ assets/               ← manifest.json / meta.json / chapters / images / audio / fonts
```

> `player-static/`、`extensions/`、`ui/` 属于第三方非开源运行时，**不是本项目的代码**，
> 放在仓库里只为让评审点开链接就能玩。许可声明见 [NOTICE.md](NOTICE.md)。

**线上地址：https://yang-yongyi.github.io/project/**

启用方式：仓库 → Settings → Pages → Source `Deploy from a branch` → Branch `main` + 目录 `/ (root)`。

已实测（2026-12-09）：

| 资源 | 状态 | Content-Type |
|---|---|---|
| `/index.html` | 200 | `text/html` |
| `/assets/manifest.json` | 200 | `application/json` |
| `/player-static/*.js` | 200 | `application/javascript` |
| `/extensions/*/dist/index.mjs` | 200 | **`text/javascript`** ✅ |

> 关键点：`.mjs` 必须被服务成 JavaScript，否则扩展加载失败会白屏。
> 仓库根的 `.nojekyll` 就是为绕过 Jekyll 处理、避免 `.mjs` 被当成静态文件忽略。
> 另外 `.gitignore` 里必须写 `/dist/` 而不是 `dist/`，否则 `extensions/*/dist/` 会被忽略。

导出的 `门内的春天-1.0.0-web.zip` 是两层结构（`assets/` + `web/`，入口 `/web/index.html`），
适合丢到任意静态托管；本仓库根目录这份是为了 Pages 重新组织过路径的版本。

## 4. 尾声黑屏的修复（已应用 ✅）

现象与根因见 `PROCESS.md` §2。**v1.0.0 已经修复**：`src/chapters/ad3506e0e4f1.json`
（第 11 章，旧文件名为 `67481777e14a.json`）最后一个演出块是 `returnToEntry`：

```json
{"id":"e1f7ce4a-d940-4ec1-a36b-e3022ef4b34d","type":"returnToEntry","props":{"disabled":false}}
```

与首版相比，这一版还做了两处改动：

| 改动 | 首版 | v1.0.0 |
|---|---|---|
| 尾声最后一块 | `curtain close`（黑屏，无后续） | `curtain close` + **`returnToEntry`** |
| 结尾黑幕时长 | 1000 ms | 2000 ms |
| 第 11 章空 `narration` | 缺 `content` 字段 | 补为空文本 |

要点（如果以后要再改）：

- **不要用 `endChapter`**：本工程 `manifest.json` 没有 `schedule`，
  引擎走线性平铺模式，`endChapter` 拿不到 `targetNodeIndex` 就只会 `stop()`，仍然是黑屏；
- `returnToEntry` 会调用 `ScriptingSystem.restart(true)`，从入口章节「开始」重新跑，
  也就是回到标题画面；
- 若想做成"致谢 → 回标题"，在 `returnToEntry` 前插一张 `storyParagraph` 字卡即可；
- 若想在回标题时收掉 BGM，在 `returnToEntry` 前再加一个 `stopSound(BGM)` 块。

## 5. 已知构建差异

| 项 | v1.0.0 现状 | 建议 |
|---|---|---|
| `config.json → debug` | 已不带该字段（走默认关闭） | 无需处理 |
| `config.json → analytics.official` | `true` | 按需关闭 |
| `main` 包体积 | 19.2 MB（未分包） | 无需处理 |
| Android 包 | debug 签名 | 上架前需换成 release 签名 |

## 6. 校验清单（每次出新版跑一遍）

- [ ] 标题画面 → 新游戏 → 序章正常
- [ ] 逐章推进，立绘表情/场景转场正常
- [ ] 第 10 章结尾黑幕 → 第 11 章字卡正常
- [ ] **第 11 章结束后回到标题**（修复后必须验证这一条）
- [ ] BGM 在结束时不残留
- [ ] 存档 / 读档 / 历史 / 设置 可打开
