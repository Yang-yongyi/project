# BUILD · 从源数据到可玩版本

本作由 **LetsGal Studio** 制作并导出，引擎代码不在本仓库。
仓库里的 `src/` + `assets/` 就是"装配一份可玩版本"所需的全部输入。

---

## 1. 构建信息（导出版自带）

| 项 | 值 |
|---|---|
| 游戏 ID | `5e076916-cdcb-43d2-a530-54855985ccea` |
| 引擎版本 | `1.0.0` |
| 构建 ID | `2026-12-07T12:43:02.057Z-ecf92b` |
| 分辨率 | 1920 × 1080（16:9） |
| 外壳 | Electron `41.1.1`（win32-x64） |
| 入口章节 | `开始` |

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

### C. 网页版（推荐给评审）

`resources/app/web/` 就是一个纯静态站点：

```
resources/app/web/
├─ index.html
├─ config.json
├─ player-static/
├─ extensions/
└─ resources/
```

用一个静态服务器指向这个目录即可运行（需要 HTTP，`file://` 会因为 ES Module 跨域失败）：

```bash
# 任选其一
npx serve resources/app/web
python -m http.server 8123 --directory resources/app/web
```

部署到 Cloudflare Pages / Netlify / GitHub Pages 时，**发布根目录就选 `resources/app/web`**。

## 4. 尾声黑屏的修复（待应用）

现象与根因见 `PROCESS.md` §2。在 `src/chapters/67481777e14a.json`（第 11 章）的
最后一个 `curtain close` 之后，追加两个演出块：

```json
{
  "id": "<新 uuid>",
  "type": "stopSound",
  "props": {
    "disabled": false,
    "soundType": "BGM",
    "action": "stop",
    "fadeDuration": "1500",
    "uri": "",
    "soundId": ""
  }
},
{
  "id": "<新 uuid>",
  "type": "returnToEntry",
  "props": { "disabled": false }
}
```

要点：

- **不要用 `endChapter`**：本工程 `manifest.json` 没有 `schedule`，
  引擎走线性平铺模式，`endChapter` 拿不到 `targetNodeIndex` 就只会 `stop()`，仍然是黑屏；
- `returnToEntry` 会调用 `ScriptingSystem.restart(true)`，从入口章节「开始」重新跑，
  也就是回到标题画面；
- 若想做成"致谢 → 回标题"，在 `returnToEntry` 前插一张 `storyParagraph` 字卡即可。

## 5. 已知构建差异

| 项 | 当前 | 建议 |
|---|---|---|
| `config.json → debug` | `true` | 正式版可改 `false` |
| `config.json → analytics.official` | `true` | 按需关闭 |
| `main` 包体积 | 19.2 MB（未分包） | 无需处理 |

## 6. 校验清单（每次出新版跑一遍）

- [ ] 标题画面 → 新游戏 → 序章正常
- [ ] 逐章推进，立绘表情/场景转场正常
- [ ] 第 10 章结尾黑幕 → 第 11 章字卡正常
- [ ] **第 11 章结束后回到标题**（修复后必须验证这一条）
- [ ] BGM 在结束时不残留
- [ ] 存档 / 读档 / 历史 / 设置 可打开
