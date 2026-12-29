# 光影UI · 实现细节

光影UI 是 DeepSeek Harness 桌面版的外观装饰插件：整窗柔和渐变底 + 半透明玻璃面板，暗色是星空静谧感，左上角日月开关 / 侧栏品牌标志切换明暗时波纹从点击点荡开。本文记录实现方式与踩过的坑，面向想改代码或排查问题的贡献者。

## 文件分工

| 文件 | 作用 |
|---|---|
| `index.js` | 宿主侧 Cordis 入口，`apply()` 为空——外观全部在渲染进程完成 |
| `cordis.patch.yml` | bundle 层：插入 `id: dsh-guangying-ui, name: dsh-guangying-ui` 一行 |
| `client.js` | 全部前端代码：两套 `--dsw-*` token、玻璃 CSS、日月开关、波纹切换、Hero 情话 |
| `locale/*.json` | 插件市场卡片标题与描述（中 / 英） |
| `prototype/theme-switch.html` | 日月开关的独立展示页，支持 `?state=on|off&ms=&rise=` |
| `docs/images/` | README 用的预览图 |

## 启动链路

`client.js` 以 `window.__ModuleLoader__.load({ id: 'dsh-guangying-ui', factory })` 注册客户端模块，模块 id 与 `package.json` 的 `name` 一致。`factory` 返回的插件对象在 `apply()` 里按顺序调用：

1. `installSurface()` —— 注入全部外观 CSS（亮 / 暗 token + 玻璃样式）
2. `installQuietMode()` —— 窗口失焦 / 最小化时降耗（撤 backdrop-filter、暂停动画）
3. `installThemeToggle()` —— 接上应用自己的主题入口（品牌标志），挂 View Transition 波纹
4. `installHeaderThemeSwitch()` —— 左上角日月胶囊开关
5. `installComposerGlass()` —— 输入框玻璃与聚焦 / 有字变实
6. `installSessionGlass()` —— 侧栏会话行的液态玻璃质感
7. `installHeroLove()` —— 新会话首页无 logo + 随机情话
8. `installHeroIdle()` —— 首页输入卡片未交互时收小淡出

## 主题系统

- 应用会立刻抹掉 `body[data-ds-dark-theme]`（其 theme presenter 会重新投影），所以插件自己挂开关：`html[data-dsh-dark]` 与 `html[data-dsh-light]` 二选一，互斥。
- 两套 `--dsw-*` token 是从对应版本 `app.asar` 的 `@deepseek-ai/dsh-client-ui-theme` 样式里抄录的色板，并逐条 `!important` 压过应用自身的 inline 投影。**暗色 token 必须抄全**：卡片相关的 `--dsw-alias-card-fill` / `-card-fill-hover` / `-card-tile-fill` 若漏掉，暗色下交付文件卡片与「已编辑 N 个文件」头部会落回默认浅色底变成白卡。
- 暗色下的卡片填色：
  - `--dsw-alias-card-fill: rgba(24, 32, 48, .78)`
  - `--dsw-alias-card-fill-hover: rgba(38, 50, 72, .86)`
  - `--dsw-alias-card-tile-fill: rgba(255, 255, 255, .06)`
- 偏好存 `localStorage['dsh-theme-pref']`；首次打开跟随系统深浅色。

## 玻璃样式要点

- **底色**：`html body` 铺 `#dfe7f3` + 多层 radial 光斑；暗色是 `#05070e` 打底的星空渐变与星点 tile。
- **主区**：`[class*="centerCol"]` 是半透明玻璃片 + 斜掠高光 + 顶部亮边，圆角 22px，四周留 6~10px 露出底色；不画底部硬边。
- **输入框**：空着时半透明玻璃；`:focus-within` 或 `.dsh-composer-filled` 时换成不透明玻璃。
- **侧栏**：`.wtg9ga_root`、会话行、选中态各有亮暗两套；侧栏内层自带的不透明底必须洗成透明，否则看不到底纹。
- **卡片**：交付卡片、变更文件列表直接复用应用的 `--dsw-alias-card-fill` 等 token，不写组件散类名。
- **失焦降耗**：给 `html` 挂 `dsh-quiet`，撤掉三块 `backdrop-filter`、暂停动画、`will-change: auto`。

## 日月开关

- `installHeaderThemeSwitch()` 把 `#dsh-header-theme-switch` 插进侧栏 `.logoRow` 的 `.brand` 与折叠按钮之间（`insertBefore(btn, toggle)`），是 flex 流内占位；不要塞进 React 的 `.brand` 按钮内部。Windows 下折叠按钮 fixed 不占流。
- 尺寸 `36×18px`（`font-size: 1.2px` 的 em 体系），与品牌鱼 logo 同高；窗口 `data-windows-titlebar` 下 `top: 1px` 对齐。侧栏收起或剩余宽度不足时自动隐藏（`ResizeObserver` + 500ms 轮询）。
- 状态以 `html[data-dsh-dark]` 为准；点击调用 `window.__dshRipple`，与品牌标志共用 View Transition 波纹与 `THEME_KEY`。`MutationObserver` 监听 `data-dsh-dark` / `data-dsh-light`，同步 `aria-checked` 并触发同一段动画。
- **两段式节奏**：第一段是旧天体在右侧落下，时长 `D = window.__dshRippleMs`（默认 `320ms`，与面板波纹等长）；第一段完全结束后第二段才开始：新天体升起，`R = RISE_MS = 860ms`（CSS `--dts-rise`）。即星夜→白昼为 `0–D` 月落、`D–D+R` 太阳东升；白昼→星夜为 `0–D` 日落、`D–D+R` 蓝月东升；默认总时长约 `1.18s`。类移除定时器 `D + R + 40ms`。
- 太阳和月亮共用同一条左→右轨迹：都停在右侧（`.dts-orbit--moon` 与 `.dts-orbit--sun` 都是 `left: 17.8em`），都从右侧落下（`dshHdrSetXOut`），都从左下东升到右端（`dshHdrRiseXIn`）；星点放在左半区（`left: 5.0–14.8em`）。
- 只动画 8 个小层的 `transform / opacity`，无 SVG 滤镜、无模糊、无常驻动画；`prefers-reduced-motion` 下关闭动画。
- HMR 重挂会先清理旧 `<style>`、监听、观察器与定时器。

## 波纹切换

- `rippleSwitch(x, y)` 用 `document.startViewTransition()` 截新旧两帧，在 `::view-transition-new(root)` 上把 `clip-path` 从 `circle(0px at x y)` 扩到覆盖最大半径的圆；时长 `Number(window.__dshRippleMs) || 320`，缓动 `cubic-bezier(.4,0,.2,1)`。
- 不支持 View Transition 时瞬间换主题。
- 按下瞬间另有一颗 260ms 的小涟漪环（`#dsh-tap-ring`），填住 View Transition 拍快照 + 换主题约 100ms 的停顿。
- `window.__dshRippleBusy` 防止连点；偏好写入 `localStorage['dsh-theme-pref']`；右上角窗口控件条颜色在波纹结束后同步（`syncTitleBar()`）。
- 如果需要从外部改节奏，设置 `window.__dshRippleMs` 即可，主波纹与第一段天体落下一起跟随。

## 新会话 Hero

- 空白新会话隐藏 logo（`.fishHitbox`），只显示情话 + 颜文字；法 / 俄原文下方多一行中文小字。
- 文本 / 字体经 `html` 上的 CSS 自定义属性传入，由 `.titleGroup::before`（情话）、`::after`（颜文字）、`.headline::after`（译文）渲染，不直接改 React 文本节点。
- 每次打开新会话才从 `HERO_LINES`（23 条）随机抽一条，且不与上一条重复；空闲时没有定时器、没有持续动画。通过 `.titleGroup` 上 1ms 的不可见动画 `dsh-hero-love-awake` 的 `animationstart` 感知挂载。
- 入场淡入上浮 `0.68s` 一次；片头反光通过 `mask-clip: text` 裁到字形、`translateX` 扫一次即停；窗口隐藏时暂停。
- 输入卡片收起：仅在空白 Hero 且未交互时 `scale(.8)`、`opacity:.6` 并隐藏底部控件行；点击 / Tab 聚焦 / 输入文字后恢复；已有草稿不会收起。

## 维护与排查笔记

- **类名带 hash**（`mP3x-q_centerCol`、`wtg9ga_root`…）：一律用 `[class*="语义子串"]` 选择，不要写死全名。
- **注入样式前先删同 id 的 `<style>`**，不能写 `if (已有) return`，否则改样式永远不生效（HMR 也靠这个）。
- 卡面底色不要用 `var(--dsw-alias-bg-base)`（是灰色）；玻璃色显式写 rgba。
- 右上角窗口控件条是 Electron 的 `titleBarOverlay`（主进程画的，不在网页里）：靠改 `html[lang]` 触发 preload 重读 body 底色来同步，并要等波纹走完再同步，否则深色里会露一块白。preload 采样的探针 span 上挂了 `--dsw-specific-sidebar-fill`，必须把它压成透明，否则 overlay 会画成一块白板。
- HMR 按文件元数据哈希重算 rev，但已在运行的 `setInterval` 探针不会被清掉，清理代码要自己 `clearInterval`。
- 应用版本是 `0.4.0-rc.1` 时整理的以上类名与 token；升级 DSH 后重点回归：主区玻璃、输入框、侧栏会话行、文件卡片、日月开关位置、窗口控件条。
