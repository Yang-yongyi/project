# NOTICE · 第三方组件与许可声明

本仓库**开源的部分**只有作者创作内容：

| 内容 | 位置 | 权利归属 |
|---|---|---|
| 剧情源数据（章节 JSON、meta、manifest、config） | `src/` | 本项目作者 · [CC BY-NC 4.0](LICENSE) |
| 美术、音效配置、缩略图 | `assets/` | 本项目作者（美术由 AI 生成后人工筛选）· [CC BY-NC 4.0](LICENSE) |
| 文档、截图 | 根目录 / `screenshots/` | 本项目作者 · [CC BY-NC 4.0](LICENSE) |

**以下内容不是本项目的开源产出**，随作品分发只是为了让人能直接运行：

---

## 1. LetsGal Studio 运行时（**第三方 · 非开源**）

| 项 | 说明 |
|---|---|
| 位置 | `player-static/`、`extensions/`、`ui/`（共 104 个文件 / 约 44 MB） |
| 性质 | **由 LetsGal Studio 导出的官方运行时构建产物，不是本项目编写的代码** |
| 源码 | **不包含在本仓库**；本项目**没有** LetsGal 引擎的源代码 |
| 权利 | 版权归 LetsGal（及其依赖的第三方库）所有 |
| 授权情况 | **作者已购买 LetsGal 的使用权与发布权限**（付费授权，含可盈利发布）：在授权范围内，本作品及其运行时产物可以随包分发、用于本仓库的公开演示与在线试玩 |
| 我们做了什么 | 只改**数据**（章节 JSON 的演出编排），不改引擎 |

> 换句话说：这个仓库能"看懂"的是剧情与演出数据；播放这些数据的引擎是一个**外部非开源项目**，
> 本仓库分发它属于**已购买授权**范围内的使用，而不是把它当成开源代码再发布。
> 我们没有、也不会在未授权的情况下修改或再许可 LetsGal 引擎本身。

## 2. Spine Runtimes

`SPINE-RUNTIMES-LICENSE.txt` —— 版权归 Esoteric Software LLC，
允许在遵守 Spine Editor License Agreement 的前提下集成。立绘的骨骼动画依赖它。

## 3. 字体

`assets/fonts/` 下均为开源 / 可商用字体，许可证原文见 `assets/fonts/licenses/`：

Noto Sans SC / Noto Serif SC / Noto Sans TC / Noto Serif TC、思源黑体、思源宋体、
霞鹜文楷 TC、马善政毛笔楷书、抖音美好体、OPPO Sans、Chiron（黑 / 宋 / Go Round）、
Plus Jakarta Sans、IBM Plex Sans。

## 4. BGM 与音效

来自公开素材库（耳聆网等），按素材库授权范围用于本作；
具体清单见 `src/manifest.json` 中 `audio/*` 的映射。

## 5. 美术

111 张场景 / 立绘 / 差分由**即梦 AI** 生成，经人工筛选、调色、裁切后使用。
不使用第三方受版权保护的图源。

---

## 一句话

**开源的是"这个故事怎么被编排出来的"（`src/` + `assets/` + 文档），不是"播放器本身"。**
播放器（LetsGal Studio 运行时）属于第三方非开源项目，**作者已获可盈利发布授权**，
因此随作品分发、公开演示与在线试玩均在授权范围内；其源码不在本仓库，也不属于本项目的开源内容。
