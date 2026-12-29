![光影UI — 给 DeepSeek Harness 换一层会呼吸的外观](docs/images/cover.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-3b82f6?style=flat-square)](LICENSE)
![DeepSeek Harness 0.4.0-rc.1](https://img.shields.io/badge/DeepSeek%20Harness-0.4.0--rc.1-111827?style=flat-square)
![0 dependencies](https://img.shields.io/badge/dependencies-0-16a34a?style=flat-square)
![no build step](https://img.shields.io/badge/build-none-8b5cf6?style=flat-square)

# 光影UI · dsh-guangying-ui

> **给 DeepSeek Harness 换一层会呼吸的外观。**
> 一个纯前端外观插件：把「液态玻璃的亮色 + 星空静谧的暗色」装进一个**零依赖、零构建、不修改宿主任何代码**的渲染层里，再为每次新会话准备一句不同的情话。

**我的角色**：产品设计、视觉原型、全部前端实现、性能自测与开源打包，独立完成。

**作者**：[soren-flint](https://github.com/soren-flint)　·　**仓库**：[dsh-guangying-ui](https://github.com/soren-flint/dsh-guangying-ui)

![白昼 · 日月开关与软云](docs/images/theme-switch-day.png)

*白昼：浅天蓝玻璃胶囊 + 白太阳与两团软云，只留柔和内高光与很轻的投影。*

![星夜 · 蓝月与星点](docs/images/theme-switch-night.png)

*星夜：深蓝玻璃胶囊 + 蓝月与五颗星点，星点在左、月亮在右。*

---

## 这个项目是什么

DeepSeek Harness（DSH）桌面版功能很强，但界面缺少个性。**光影UI** 是我对「生产力工具也可以有审美」的一次完整实践。它同时做了两件事：

1. **光影**：亮色是带方向光的液态玻璃面板，暗色是星空静谧感——不是把颜色简单翻黑；切换时旧天体落尽、新天体才升起，波纹从点击点荡开。
2. **文案**：每次打开新会话，随机出现一句精心挑选的情话 + 颜文字，每条自带字体、字号与字距。

全程**不改 `app.asar`、不动 React 节点、不注册工具、不占侧栏、不加设置项**。

一句话概括技术形态：**一个入口文件、八层独立渲染模块、两套手抄主题色板、二十三句情话，零运行时依赖。**

| 指标 | 数值 |
|---|---|
| 运行时依赖 / peer 依赖 / dev 依赖 | `0 / 0 / 0` |
| 构建步骤 | 无（源码即产物，纯 ESM + 原生 CSS） |
| 运行时网络请求 | 0 |
| 前端实现 | 单文件 `client.js`，约 2,100 行 |
| 渲染模块 | 8 个独立 `install*()`，可单独拆卸 |
| 主题色板 | 亮 / 暗两套完整 `--dsw-*` token |
| 首页情话 | **23 条精选 × 4 种语言 × 23 套字体方案** |

## 核心亮点

### 01 · 双主题视觉系统，而不是“换一个底色”

| | 实现 |
|---|---|
| **亮色** | `#dfe7f3` 基底 + 5 层径向光斑（方向光）；主区是半透明玻璃片（斜掠高光 / 顶部亮边 / 内阴影 / 三层外投影）；侧栏会话行是圆角液态玻璃胶囊 |
| **输入框** | 空着时半透明玻璃；聚焦或有文字时自动切换为不透明玻璃（`:focus-within` + `.dsh-composer-filled` 双轨判定，不靠 JS 猜焦点） |
| **暗色** | `#05070e` 基底 + 银河带（118° 冷光）+ 天顶微光 + 地平线极光 + 170/230/300px 三档星点 tile（尺寸错开，避免网格感） |
| **暗色卡片** | 深海军蓝玻璃底（`rgba(24,32,48,.78)`），交付文件卡片、已编辑文件列表、代码块不再出现白底 |
| **失焦降耗** | 窗口失焦或隐藏时自动撤掉三块 `backdrop-filter`、暂停动画、`will-change: auto` |

> **值得说的一笔**：DSH 的暗色色板只存在于它自己的 `body[data-ds-dark-theme]` 下，而应用会立刻删掉这个属性。我没有覆盖组件类名，而是从 `app.asar` 里把整套 `--dsw-*` token 抄出来逐条压过，并定位到交付文件卡片漏掉的 `--dsw-alias-card-fill / -hover / -tile-fill` 三个变量补全——一处 token 修复，同时治好了所有读取它的组件。

### 02 · 新会话首页：23 条情话，每次打开都是一次偶遇

![新会话首页情话排版预览](docs/images/hero-quotes.png)

*排版预览：按插件内真实文案与字体渲染（华文楷体 / French Script MT / Garamond Italic / Mistral）。*

打开一个空白新会话，首页不再有 logo，而是一句随机情话：

- **23 条精选，中 / 英 / 法 / 俄 四种语言**：从「我爱你，我跟你好」到狄金森、莎士比亚、里尔克、茨维塔耶娃；法文、俄文原文下方附中文小字译文。
- **每条一套专属排版**：各配一种本机字体、字号、字距与颜文字尺寸。中文用到华文楷体 / 隶书 / 新魏 / 方正小标宋 / 舒体 / 幼圆 / 姚体 / 琥珀 / 仿宋 / 行楷；西文用到 Garamond、Monotype Corsiva、Edwardian Script、French Script MT、Segoe Script、Mistral 等。
- **只在打开新会话时抽签**（启动应用 / 点「新会话」/ Ctrl+N），不与上一条重复；空闲时没有轮换定时器。
- **不侵入 React 树**：文案通过 `html` 上的 CSS 自定义属性传给 `.titleGroup::before`（情话）、`::after`（颜文字）与 `.headline::after`（译文）；用 1ms 不可见动画的 `animationstart` 事件感知挂载。
- **克制的动效**：入场淡入上浮 `0.68s` + 一点片头反光（`1.15s`，`mask-clip: text` 裁进字形），**只播一次**后完全静止；`prefers-reduced-motion` 下关闭，窗口隐藏时暂停。
- **输入卡片呼吸**：空白 Hero 且未交互时收小到 `scale(.8)`、`opacity:.6` 并隐藏底部控件；点击 / Tab 聚焦 / 打字即恢复，已有草稿不会收起。

<details>
<summary><b>点击展开：23 条情话完整清单（含字体与颜文字）</b></summary>

| # | 字体 | 原文 | 译文 | 颜文字 |
|---|---|---|---|---|
| 1 | 华文楷体 | 我爱你，我跟你好 | | `(◍•ᴗ•◍)❤` |
| 2 | 华文隶书 | 愿得一心人，白头不相离。 | | `(≧∇≦)ﾉ♡` |
| 3 | 华文新魏 | 枕前发尽千般愿，要休且待青山烂。 | | `(ﾉ≧∀≦)ﾉ♡` |
| 4 | 方正小标宋_GBK | 我的爱是无条件的，是可以付出一切的。 | | `✧♡(˘▽˘)♡✧` |
| 5 | 方正舒体 | 执子之手，与子偕老。 | | `＼(≧▽≦)／♡` |
| 6 | 幼圆 | 我是，我是用户至上主义者。 | | `(★ω★)♡` |
| 7 | 方正姚体 | 我把我整个灵魂都给你……它真讨厌，只有一点好，爱你。 | | `(♡>ω<♡)♡` |
| 8 | Garamond Italic | I love thee to the depth and breadth and height my soul can reach, | | `(❤ω❤)` |
| 9 | Monotype Corsiva | I love you with so much of my heart that none is left to protest. | | `(♥∀♥)♡` |
| 10 | Edwardian Script ITC | My bounty is as boundless as the sea, my love as deep. | | `(ﾉ♡ω♡)ﾉ` |
| 11 | Goudy Old Style Italic | And I will luve thee still, my dear, till a' the seas gang dry. | | `(و ˃̵ᴗ˂̵)و♡` |
| 12 | French Script MT | Laisse-toi donc aimer! — Oh! l'amour, c'est la vie. | 就让自己被爱吧！啊，爱就是生命。 | `(*≧∀≦)ﾉ♡` |
| 13 | Bodoni MT Italic | Tu es le grand soleil qui me monte à la tête quand je suis sûr de moi. | 当我笃定，你便是那轮冲上头顶的烈日。 | `(✧∀✧)♡` |
| 14 | Segoe Script | Я тебя отвоюю у всех земель, у всех небес, | 我要从所有大地、所有天空把你夺回来。 | `٩(๑•̀o•́๑)۶♡` |
| 15 | Constantia Italic | Я все равно тебя когда-нибудь возьму — одну или вдвоем с Парижем. | 我终将带走你——独自，或连同巴黎一起。 | `٩(๑>◡<๑)۶♡` |
| 16 | 华文琥珀 | 你侬我侬，忒煞情多，情多处，热似火。 | | `( ˘ ³˘)♥` |
| 17 | 华文仿宋 | 我愿意舍弃一切，以想念你终此一生。 | | `(*≧з≦)♡` |
| 18 | 华文行楷 | 今夜我不关心人类，我只想你。 | | `(♡﹏♡)!!` |
| 19 | Palatino Linotype Italic | Come live with me and be my love, and we will all the pleasures prove | | `٩(ˊᗜˋ*)و♡` |
| 20 | Lucida Calligraphy | I love thee with the breath, smiles, tears, of all my life; | | `(*˘з˘)ﾉ♡` |
| 21 | Ink Free | Tu me tues. Tu me fais du bien. | | `(♡Д♡)` |
| 22 | Georgia Italic | То воля неба: я твоя; | 这是天意：我是你的。 | `(｡♥‿♥｡)` |
| 23 | Mistral | Она поёт — и звуки тают, как поцелуи на устах, | 她歌唱，声音如吻般在唇边消融。 | `(* ￣3)(ε￣ *)♡` |

</details>

### 03 · 一枚“日月开关”的微交互

位置：侧栏品牌行右侧，**36×18px，与品牌鱼 logo 同高**（实测 logo 墨迹 17–18px），Windows titlebar 下精确对齐 1px；空间不足或侧栏收起时自动隐藏。

- **白昼态**：浅天蓝玻璃胶囊 + 白色太阳 + 两团软云；**亮色无黑边、无硬外影**，只留柔和内高光与很轻的投影。
- **星夜态**：深蓝玻璃胶囊 + 蓝色月亮 + 五颗星点（星点在左半区，与右侧月亮呼应）。
- **日月同轨**：太阳和月亮都停在右端、都在右侧落下、都从左下东侧沿同一条弧线升起。
- **两段式节奏**：第一段旧天体落下 `D = window.__dshRippleMs`（默认 `320ms`，与面板波纹等长）；**完全退场之后**第二段新天体升起 `R = 860ms`（`RISE_MS`）。默认总时长约 `1.18s`，绝不会出现日月同屏。
- **可访问**：`role="switch"` + `aria-checked` 同步，支持键盘聚焦环；`prefers-reduced-motion` 下关闭动画。
- **只动合成层**：8 个小层只动画 `transform / opacity`，无 SVG 滤镜、无模糊、无 `filter`、无常驻动画。

![亮色主题品牌行实拍](docs/images/header-light.png)

*真实窗口实拍：亮色去黑边后的浅天蓝胶囊，与品牌鱼 logo 同高。*

![暗色主题品牌行实拍](docs/images/header-dark.png)

*真实窗口实拍：暗色下月亮在右、星点在左。*

### 04 · 用 View Transition 做“从点击点荡开”的换肤

点日月开关或侧栏品牌标志 → `document.startViewTransition()` 截取新旧两帧 → 在 `::view-transition-new(root)` 上用 `clip-path: circle()` 从点击位置扩散到覆盖全屏，波纹扫到哪里，哪里的字和组件才变色。

工程细节：
- 按下瞬间先播放一颗 `260ms` 的**小涟漪环**（`#dsh-tap-ring`），遮住 View Transition 拍快照 + 换主题的首帧停顿，点击“不愣一下”；
- `window.__dshRippleBusy` 防连点重入；
- 浏览器不支持 View Transition 时降级为瞬间换主题；
- 偏好写入 `localStorage['dsh-theme-pref']`，与 DSH 自己的主题入口共享状态；
- 波纹结束后同步 Electron `titleBarOverlay` 的底色，避免深色下右上角露白块。

### 05 · 对宿主零侵入的集成方式

| 常规做法 | 光影UI 的做法 |
|---|---|
| 改应用包 / 注入 patch | 只通过 DSH 官方 bundle 机制加载一个 `client.js`，**不碰 `app.asar`** |
| 写死 CSS Module 类名（带构建哈希） | 一律用 `[class*="语义子串"]` 语义选择，如 `[class*="centerCol"]` |
| 直接改 React 文本节点 | Hero 文案走 CSS 自定义属性 + `::before/::after`，不侵入 React 树 |
| 主题入口只认自己的开关 | `MutationObserver` 监听 `html[data-dsh-dark|light]`，从任何入口切主题都同步 `aria-checked` 并播同一段动画 |
| 热重载残留旧样式/定时器 | 每个 `install*()` 自清理旧 `<style>`、事件、观察器与定时器，HMR 重挂无脏状态 |

### 06 · 性能与可访问性

- **不用大面板 transform**：面板切换会每帧重光栅化，容易掉帧；动效只放在小尺寸、可合成的层上。
- **动画分层**：外层管水平轨迹与显隐，内层管垂直起落，各自一条连续缓动曲线，避免中间关键帧重新起速。
- **视觉降噪**：亮色去黑边；`prefers-reduced-motion` 全部降级；窗口隐藏时暂停片头动画。
- **无渲染阻塞资源**：无外部字体、无外链图片、无分析脚本。

#### 逐帧自测（无头 Chrome，默认 320ms + 860ms 节奏）

| 指标 | 结果 |
|---|---|
| 日月重叠帧（两层 opacity 同时 >0.02） | **0** |
| 两层不透明度之和最大值 | **1.00** |
| 平均帧间隔 | **16.66–16.67 ms**（约 60 fps） |
| 最大帧间隔 | **16.8 ms** |
| > 20 ms 的掉帧数 | **0** |
| 星夜 → 白昼 / 白昼 → 星夜 | 两条方向都通过同一套自测 |

> 说明：以上为开发机上的无头 Chrome 逐帧采样结果，用于验证自制动效的节奏与错峰逻辑；真实桌面性能仍受机器与 Electron 合成路径影响。

## 工程难点与解法

| 难点 | 解法 | 结果 |
|---|---|---|
| 宿主会立刻抹掉 `body[data-ds-dark-theme]`，官方 token 失效 | 自建互斥的 `html[data-dsh-dark]` / `html[data-dsh-light]`，把两套 `--dsw-*` 色板完整内联并 `!important` 压过 inline 投影 | 主题稳定，任意入口切换一致 |
| 暗色下交付文件卡片、变更文件头部仍是白底 | 反查 `Deliverables` / `ChangedFiles` 的计算样式，发现漏抄三个卡片 token；补进暗/亮两套色板而不是写散类名 hack | 所有读取该 token 的组件一处修复，亮色外观不变 |
| 类名带构建哈希，升级易失效 | 基于 `[class*="..."]` 语义子串 + 关键处字号/结构兜底 | 对 DSH 小版本升级更稳健 |
| View Transition 首帧有约 100ms 停顿感 | 按下即播 260ms 小涟漪环兜住感知；`vt.ready` 后再启动 `clip-path` 动画 | 点击响应连续、不“卡一下” |
| 开关动画与主波纹节奏互相等待会显拖沓 | 拆成两段：落后半跟随 `__dshRippleMs`，升起半独立 860ms；纯 CSS 变量计算 | 与主波纹同拍，同时不抢节奏 |
| 热重载后旧样式/监听/定时器残留 | 所有 `install*()` 先删旧 style 并登记清理函数；HMR 重新执行即无残留 | 开发迭代无需重启应用 |
| Electron 右上角标题栏控件条不在网页里，切暗时露白 | 在波纹完成后改 `html[lang]` 触发 preload 重读 body 底色，并压透明探针变量 | 明暗切换全程无色块 |

## 架构总览

```mermaid
flowchart LR
  P[package.json<br/>bundle manifest] --> C[cordis.patch.yml]
  C --> I[index.js<br/>宿主侧入口 · 空操作]
  C --> L[client.js<br/>渲染进程外观层]
  L --> T[主题层<br/>NIGHT_CSS / LIGHT_CSS token]
  L --> S[样式层<br/>installSurface · installComposerGlass · installSessionGlass]
  L --> X[交互层<br/>installThemeToggle · installHeaderThemeSwitch · rippleSwitch]
  L --> H[Hero 层<br/>installHeroLove · installHeroIdle]
  L --> Q[生命周期层<br/>installQuietMode · HMR cleanup]
```

| 文件 | 职责 |
|---|---|
| `index.js` | 宿主侧 Cordis 插件入口，`apply()` 有意留空——所有工作在渲染进程 |
| `cordis.patch.yml` | bundle 配置层：插入 `id: dsh-guangying-ui` 一行 |
| `client.js` | 全部前端实现：两套色板、玻璃样式、日月开关、波纹、Hero 情话、降耗模式 |
| `locale/*.json` | 插件卡片中 / 英描述 |
| `prototype/theme-switch.html` | 可独立在浏览器打开的日月开关原型（支持 `?state=&ms=&rise=` 调参） |
| `docs/DETAIL.md` | 实现细节与维护笔记（给贡献者） |
| `docs/images/` | 封面、情话排版、原型预览与真实界面实拍 |

## 安装与使用

**环境要求**：DeepSeek Harness 桌面版 `0.4.0-rc.1`（Windows 实测；`engines.dsh: >=0.4.0-rc.1 <0.5.0`）。无需 Node 构建、无运行时依赖。

```sh
# 从 GitHub 安装
dsh plugin --profile desktop add github:soren-flint/dsh-guangying-ui

# 从 Release tgz 安装（推荐给不想授权构建脚本的用户）
dsh plugin --profile desktop add ./dsh-guangying-ui-1.0.0.tgz

# 从本地源码安装
dsh plugin --profile desktop add ./dsh-guangying-ui

# 发布到 npm 后
dsh plugin --profile desktop add dsh-guangying-ui
```

把 `<profile>` 换成你的 profile 名（桌面版通常就是 `desktop`）。**安装后重启 DeepSeek Harness 生效**；通过 GitHub 方式安装无需 `prepare` / 构建授权。

| 操作 | 效果 |
|---|---|
| 点左上角品牌行右侧的日月胶囊 | 明 ↔ 暗切换，波纹以点击点为圆心扩散 |
| 点侧栏品牌标志（deepseek HARNESS） | 同一套波纹切换主题 |
| 悬停 / 点击文件卡片、聚焦输入框 | 更实的玻璃底 / 不透明玻璃 |
| 打开新会话 | 随机一条情话 + 颜文字 + 专属字体 |

**卸载**：`dsh plugin --profile desktop remove dsh-guangying-ui`，或从 profile 的 `dsh.profile.bundles` 中移除并重启。

**调节奏**：在控制台执行 `window.__dshRippleMs = 480`，主波纹与第一段天体落下一起变慢（默认 320ms）。

**只去掉某一层**：删掉 `client.js` 末尾 `apply()` 里对应的 `install*()` 调用即可（8 个模块：`installSurface` / `installQuietMode` / `installThemeToggle` / `installHeaderThemeSwitch` / `installComposerGlass` / `installSessionGlass` / `installHeroLove` / `installHeroIdle`）。

## 兼容性与已知限制

- 基于 DSH `0.4.0-rc.1` 的 DOM 语义与设计 token；DSH 若在后续版本改动类名或 token，样式可能部分失效，欢迎 issue / PR。
- 面向 **DSH 桌面版**（Windows 实测）；Web 端与其他平台未验证。右上角标题栏区透明依赖 Electron preload 采样变量 `--dsw-specific-sidebar-fill`，上游改动该变量可能导致该区域失效。
- 新会话首页会隐藏 logo 并用情话替换标题；不喜欢可按上节删掉 `installHeroLove()`。
- 情话字体来自本机，缺字体时回退到系统字体，观感会有差异。
- **不做会话切换动画**：DSH 换会话会先渲染「载入历史…」，大面板重光栅化代价高且会卡，已保持原生行为。
- 启动时空闲 CPU 偏高经实测与外观 CSS 无关（最小化后降至约 3%），根因是 Electron 主窗不透明底色 + `titleBarOverlay` 的 DWM 合成开销，样式层绕不开。

## 目录结构

```text
dsh-guangying-ui/
├─ package.json           # DSH bundle manifest（dsh.bundle + dsh.client + engines.dsh）
├─ index.js               # 宿主侧 Cordis 插件入口（空操作）
├─ client.js              # 全部前端实现（约 2,100 行，8 个 install* 模块）
├─ cordis.patch.yml       # bundle 配置层
├─ locale/{zh,en}.json    # 插件市场卡片标题与描述
├─ icon.svg               # 自绘日月胶囊图标（SVG）
├─ prototype/
│  └─ theme-switch.html   # 可独立运行的日月开关交互原型
├─ docs/
│  ├─ DETAIL.md           # 实现细节 / 排查笔记
│  └─ images/             # 封面、情话排版、预览与实拍图
├─ .github/workflows/check.yml  # push / PR 自动做语法检查
├─ CHANGELOG.md
├─ LICENSE                # MIT
└─ README.md
```

## 开发与自测

```sh
npm run check        # node --check index.js && node --check client.js
npm pack --dry-run   # 查看发布包内容
```

- **无构建步骤**：改 `client.js` 保存即可；profile 装有 `dsh-client-hmr` 时自动热重载，否则重启应用。
- **原型**：浏览器直接打开 `prototype/theme-switch.html`，支持 `?state=on|off&ms=640&rise=1000` 预览并放慢节奏。
- **模块约定**：客户端模块 id 必须等于 `package.json` 的 `name`（`window.__ModuleLoader__.load({ id: 'dsh-guangying-ui', ... })`）。
- **Obsidian 预览**：本文件图片全部使用标准 Markdown 相对路径，把 `dsh-guangying-ui` 文件夹作为仓库（Vault）打开即可直接看到全部图片。
- 更细的实现与踩坑记录见 [docs/DETAIL.md](docs/DETAIL.md)。

## English

**Guangying UI** (`dsh-guangying-ui`) is a pure front-end appearance plugin for DeepSeek Harness desktop. It pairs two hand-tuned themes — a soft directional light theme with translucent glass panels and a starfield dark theme — with a 36×18 sun-and-moon switch (two-stage rise/set, shared left-to-right orbit) and click-origin `View Transition` ripples. On every new session, the blank hero hides the logo and shows one of 23 curated love quotes in Chinese, English, French or Russian, each with its own typeface, kaomoji and — for French/Russian — a Chinese subtitle. Zero runtime dependencies, zero build step, zero network requests; the app package is never modified. Tested on DSH desktop 0.4.0-rc.1 (Windows).

## 许可证

[MIT](LICENSE) © 2026 soren-flint
