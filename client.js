// dsh-guangying-ui —— 光影UI
//
// 纯前端外观插件：不给模型加工具、不占侧栏，只做四件事
//   1. 底色   整窗铺一层带方向光的柔和渐变，主区/输入框是半透明玻璃片浮在上面
//   2. 暗色   星空静谧感（银河带 + 极光 + 星点），不是简单把颜色翻黑
//   3. 切换   左上角日月胶囊开关 / 侧栏品牌标志，以点击点为圆心荡开波纹换主题（View Transition）
//   4. 首页 Hero  无 logo；每次打开新会话随机一条情话 + 专属字体 + 颜文字；入场一次 + 片头反光一次（之后静止）；法俄下方带中文小字
//
// 主题开关是自己挂的（html[data-dsh-dark] / html[data-dsh-light]），因为应用会立刻抹掉
// 自己在 body 上的 data-ds-dark-theme；两套 token 都是从 app.asar 里抄来的原版色板，
// 逐条 !important 压过应用自身的 inline 投影。
window.__ModuleLoader__.load({
  id: 'dsh-guangying-ui',
  factory(require) {
    const NIGHT_CSS = String.raw`html[data-dsh-dark] { color-scheme: dark; }
html[data-dsh-dark] body {
  color-scheme: dark !important;
  --dsw-static-amber-100: rgb(254, 245, 231) !important;
  --dsw-static-amber-400: rgb(247, 173, 49) !important;
  --dsw-static-amber-500: rgb(245, 158, 11) !important;
  --dsw-static-amber-600: rgb(221, 134, 41) !important;
  --dsw-static-amber-900: rgb(39, 36, 31) !important;
  --dsw-static-blue-100: rgb(219, 234, 254) !important;
  --dsw-static-blue-300: rgb(147, 197, 253) !important;
  --dsw-static-blue-400: rgb(96, 165, 250) !important;
  --dsw-static-blue-450: rgb(77, 147, 248) !important;
  --dsw-static-blue-500: rgb(59, 130, 246) !important;
  --dsw-static-blue-50: rgb(239, 246, 255) !important;
  --dsw-static-blue-50p: rgb(234, 243, 255) !important;
  --dsw-static-blue-600: rgb(37, 99, 235) !important;
  --dsw-static-blue-75: rgb(229, 240, 255) !important;
  --dsw-static-blue-800: rgb(30, 64, 175) !important;
  --dsw-static-blue-900: rgb(14, 48, 116) !important;
  --dsw-static-blue-950: rgb(23, 37, 84) !important;
  --dsw-static-deepseek-100: rgb(228, 237, 253) !important;
  --dsw-static-deepseek-200: rgb(211, 226, 255) !important;
  --dsw-static-deepseek-300: rgb(183, 200, 254) !important;
  --dsw-static-deepseek-400: rgb(122, 170, 255) !important;
  --dsw-static-deepseek-450: rgb(86, 134, 254) !important;
  --dsw-static-deepseek-500: rgb(65, 118, 230) !important;
  --dsw-static-deepseek-50: rgb(237, 243, 254) !important;
  --dsw-static-deepseek-600: rgb(72, 104, 178) !important;
  --dsw-static-deepseek-700-delete: rgb(47, 76, 143) !important;
  --dsw-static-deepseek-800: rgb(52, 65, 91) !important;
  --dsw-static-deepseek-900: rgb(40, 49, 66) !important;
  --dsw-static-green-100: rgb(230, 250, 237) !important;
  --dsw-static-green-400: rgb(78, 209, 126) !important;
  --dsw-static-green-500: rgb(34, 197, 94) !important;
  --dsw-static-green-500-a08: rgb(34 197 94 / 8%) !important;
  --dsw-static-green-500-a12: rgb(34 197 94 / 12%) !important;
  --dsw-static-green-900: rgb(35, 60, 44) !important;
  --dsw-static-neutral-00: rgb(255, 255, 255) !important;
  --dsw-static-neutral-1000: rgb(0, 0, 0) !important;
  --dsw-static-neutral-100: rgb(245, 245, 245) !important;
  --dsw-static-neutral-150: rgb(237, 237, 237) !important;
  --dsw-static-neutral-200: rgb(229, 229, 229) !important;
  --dsw-static-neutral-250: rgb(220, 220, 220) !important;
  --dsw-static-neutral-300: rgb(212, 212, 212) !important;
  --dsw-static-neutral-400: rgb(162, 164, 166) !important;
  --dsw-static-neutral-500: rgb(127, 130, 135) !important;
  --dsw-static-neutral-50: rgb(250, 250, 250) !important;
  --dsw-static-neutral-550: rgb(101, 103, 107) !important;
  --dsw-static-neutral-600: rgb(84, 85, 87) !important;
  --dsw-static-neutral-700: rgb(60, 60, 61) !important;
  --dsw-static-neutral-800: rgb(41, 41, 41) !important;
  --dsw-static-neutral-850: rgb(33, 33, 35) !important;
  --dsw-static-neutral-900: rgb(15, 15, 15) !important;
  --dsw-static-neutral-bluish-00: rgb(255, 255, 255) !important;
  --dsw-static-neutral-bluish-1000: rgb(15, 17, 21) !important;
  --dsw-static-neutral-bluish-100: rgb(235, 238, 242) !important;
  --dsw-static-neutral-bluish-150: rgb(233, 236, 242) !important;
  --dsw-static-neutral-bluish-200: rgb(225, 229, 238) !important;
  --dsw-static-neutral-bluish-300: rgb(207, 211, 214) !important;
  --dsw-static-neutral-bluish-310: rgb(202, 210, 219) !important;
  --dsw-static-neutral-bluish-400: rgb(173, 178, 184) !important;
  --dsw-static-neutral-bluish-500: rgb(151, 157, 166) !important;
  --dsw-static-neutral-bluish-50: rgb(249, 250, 251) !important;
  --dsw-static-neutral-bluish-55: rgb(245, 247, 250) !important;
  --dsw-static-neutral-bluish-600: rgb(129, 133, 140) !important;
  --dsw-static-neutral-bluish-60: rgb(249, 250, 251) !important;
  --dsw-static-neutral-bluish-700: rgb(97, 102, 107) !important;
  --dsw-static-neutral-bluish-750: rgb(67, 69, 74) !important;
  --dsw-static-neutral-bluish-75: rgb(241, 243, 245) !important;
  --dsw-static-neutral-bluish-800: rgb(53, 54, 56) !important;
  --dsw-static-neutral-bluish-850: rgb(44, 44, 46) !important;
  --dsw-static-neutral-bluish-875: rgb(35, 35, 36) !important;
  --dsw-static-neutral-bluish-900: rgb(27, 27, 28) !important;
  --dsw-static-neutral-bluish-90: rgb(237, 240, 244) !important;
  --dsw-static-neutral-bluish-950: rgb(21, 21, 23) !important;
  --dsw-static-red-100: rgb(254, 226, 226) !important;
  --dsw-static-red-400: rgb(242, 90, 90) !important;
  --dsw-static-red-400-a12: rgb(242 90 90 / 12%) !important;
  --dsw-static-red-500: rgb(239, 68, 68) !important;
  --dsw-static-red-50: rgb(254, 242, 242) !important;
  --dsw-static-red-600: rgb(236, 19, 19) !important;
  --dsw-static-red-600-a08: rgb(236 19 19 / 8%) !important;
  --dsw-static-red-900: rgb(87, 12, 12) !important;
  --dsw-static-violet-400: rgb(167, 139, 250) !important;
  --dsw-static-violet-600: rgb(124, 58, 237) !important;
  --dsw-alias-bg-base: var(--dsw-static-neutral-bluish-950) !important;
  --dsw-alias-bg-document-preview: var(--dsw-static-neutral-bluish-950) !important;
  --dsw-alias-bg-document-selection: color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent) !important;
  --dsw-alias-label-document-preview: var(--dsw-static-neutral-bluish-300) !important;
  --dsw-alias-bg-layer-1: var(--dsw-static-neutral-bluish-875) !important;
  --dsw-alias-bg-layer-2: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-bg-layer-3: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, .5) !important;
  --dsw-alias-bg-mask-2: rgba(0, 0, 0, .2) !important;
  --dsw-alias-bg-mask-3: rgba(0, 0, 0, .48) !important;
  --dsw-alias-bg-mask-photo: rgba(0, 0, 0, .88) !important;
  --dsw-alias-bg-mask-drop: rgba(39, 39, 48, .7) !important;
  --dsw-alias-bg-module-platform: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-bg-multi-select: var(--dsw-static-neutral-850) !important;
  --dsw-alias-bg-overlay: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-bg-skeleton: rgba(255, 255, 255, .08) !important;
  --dsw-alias-border-inverted2: rgba(255, 255, 255, .08) !important;
  --dsw-alias-border-inverted: rgba(255, 255, 255, .06) !important;
  --dsw-alias-border-l1: rgba(255, 255, 255, .06) !important;
  --dsw-alias-border-l2-darkmode-thin: rgba(255, 255, 255, .06) !important;
  --dsw-alias-border-l2: rgba(255, 255, 255, .12) !important;
  --dsw-alias-border-l3: rgba(255, 255, 255, .16) !important;
  --dsw-alias-border-l4: rgba(255, 255, 255, .2) !important;
  --dsw-alias-brand-primary-invert: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: var(--dsw-static-deepseek-450) !important;
  --dsw-alias-brand-primary: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-brand-text: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-button-contrast-fill: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-button-elevated-fill: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-button-floating-fill: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-button-floating-hover: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-button-ghost-active-border: var(--dsw-static-neutral-bluish-600) !important;
  --dsw-alias-button-ghost-active-fill: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-button-ghost-active-hover: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-button-info-fill: var(--dsw-static-deepseek-400) !important;
  --dsw-alias-button-info-hover: var(--dsw-static-deepseek-500) !important;
  --dsw-alias-button-primary-dimmed: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-button-primary-fill: var(--dsw-alias-brand-primary) !important;
  --dsw-alias-button-primary-hover: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-button-tool-bar-fill-invisible: rgba(31, 31, 31, .36) !important;
  --dsw-alias-button-tool-bar-fill: rgba(84, 85, 87, .5) !important;
  --dsw-alias-button-tool-bar-hover: rgba(84, 85, 87, .6) !important;
  --dsw-alias-illustration-background: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-illustration-backing: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-illustration-detail: var(--dsw-static-neutral-bluish-600) !important;
  --dsw-alias-illustration-inset: var(--dsw-alias-illustration-backing) !important;
  --dsw-alias-illustration-shadow: var(--dsw-alias-illustration-backing) !important;
  --dsw-alias-illustration-surface: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, .14) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(255, 255, 255, .24) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(242, 90, 90, .15) !important;
  --dsw-alias-interactive-bg-hover-solid: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, .08) !important;
  --dsw-alias-label-caption: var(--dsw-static-neutral-bluish-600) !important;
  --dsw-alias-label-deep-diving: color-mix(in srgb, var(--dsw-static-deepseek-450) 55%, var(--dsw-static-neutral-bluish-400)) !important;
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, var(--dsw-static-blue-300) 65%, var(--dsw-static-deepseek-400)) !important;
  --dsw-alias-label-dimmed: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-label-primary-bluish: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-label-primary-dimmed: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-label-primary-foreground: var(--dsw-static-neutral-bluish-1000) !important;
  --dsw-alias-label-primary-inverted: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-label-primary: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-label-secondary: var(--dsw-static-neutral-bluish-300) !important;
  --dsw-alias-label-shimmer: color-mix(in srgb, var(--dsw-static-neutral-00) 45%, transparent) !important;
  --dsw-alias-label-tertiary: var(--dsw-static-neutral-bluish-400) !important;
  --dsw-alias-menu-icon: var(--dsw-alias-label-primary-dimmed) !important;
  --dsw-alias-link: var(--dsw-static-deepseek-400) !important;
  --dsw-alias-markdown-citation: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-markdown-code-block-banner: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-markdown-code-block: var(--dsw-static-neutral-bluish-900) !important;
  --dsw-alias-markdown-code-segment-selected: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-markdown-code-segment-unselected: var(--dsw-static-neutral-bluish-900) !important;
  --dsw-alias-markdown-inline-code: var(--dsw-static-neutral-800) !important;
  --dsw-alias-markdown-placeholder: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-markdown-tag: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-700) !important;
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-600) !important;
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-600) !important;
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-550) !important;
  --dsw-alias-state-business-primary: var(--dsw-static-deepseek-400) !important;
  --dsw-alias-state-business-tertiary: var(--dsw-static-deepseek-800) !important;
  --dsw-alias-code-diff-added: var(--dsw-static-green-500-a12) !important;
  --dsw-alias-code-diff-deleted: var(--dsw-static-red-400-a12) !important;
  --dsw-alias-file-diff-added-bg: rgb(31, 49, 36) !important;
  --dsw-alias-file-diff-added-gutter: rgb(19, 32, 22) !important;
  --dsw-alias-file-diff-added-marker: rgb(65, 201, 119) !important;
  --dsw-alias-file-diff-deleted-bg: rgb(60, 31, 27) !important;
  --dsw-alias-file-diff-deleted-gutter: rgb(40, 19, 14) !important;
  --dsw-alias-file-diff-deleted-marker: rgb(250, 66, 62) !important;
  --dsw-alias-state-done-primary: var(--dsw-static-violet-400) !important;
  --dsw-alias-state-error-primary: var(--dsw-static-red-400) !important;
  --dsw-alias-state-error-secondary: var(--dsw-static-red-400) !important;
  --dsw-alias-state-idle-primary: var(--dsw-static-neutral-600) !important;
  --dsw-alias-state-success-primary: var(--dsw-static-green-500) !important;
  --dsw-alias-state-success-secondary: var(--dsw-static-green-400) !important;
  --dsw-alias-state-success-tertiary: var(--dsw-static-green-900) !important;
  --dsw-alias-state-warn-label: var(--dsw-static-amber-600) !important;
  --dsw-alias-state-warn-primary: var(--dsw-static-amber-500) !important;
  --dsw-alias-state-warn-secondary: var(--dsw-static-amber-400) !important;
  --dsw-alias-state-warn-tertiary: var(--dsw-static-amber-900) !important;
  --dsw-alias-switch-thumb: var(--dsw-static-neutral-bluish-400) !important;
  --dsw-alias-toast-bg: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-toast-label: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-turn-trigger-bg: var(--dsw-alias-interactive-bg-hover) !important;
  --dsw-alias-turn-trigger-bg-hover: var(--dsw-alias-interactive-bg-active) !important;
  --dsw-alias-tooltip-bg: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-tooltip-key-bg: color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%) !important;
  --dsw-specific-bubble-highlight: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-specific-bubble: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-specific-input-major: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-specific-login-input: var(--dsw-static-neutral-bluish-900) !important;
  --dsw-menu-surface-fill: rgba(48, 49, 54, .64) !important;
  --dsw-alias-menu-group-header-fill: rgba(48, 49, 54, .94) !important;
  --dsw-specific-menu: rgba(48, 49, 54, .94) !important;
  --dsw-specific-selector: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-specific-sidebar-fill: var(--dsw-static-neutral-bluish-900) !important;
  --dsw-specific-sidebar-nav-item-active-accent: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-specific-sidebar-nav-item-active: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-specific-tip: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-onboarding-card-fill: color-mix(in srgb, var(--dsw-static-neutral-bluish-850) 80%, transparent) !important;
  --dsw-alias-onboarding-secondary-fill: #48494c !important;
  --dsw-alias-onboarding-checkbox-border: var(--dsw-alias-border-l2) !important;
  --dsw-alias-card-fill: rgba(24, 32, 48, .78) !important;
  --dsw-alias-card-fill-hover: rgba(38, 50, 72, .86) !important;
  --dsw-alias-card-tile-fill: rgba(255, 255, 255, .06) !important;
  --dsw-linear-gradient-think: linear-gradient(180deg, #151517 20.19%, rgba(21, 21, 23, 0) 100%) !important;
  --dsw-linear-think-select: linear-gradient(180deg, #232325 20.19%, rgba(35, 35, 37, 0) 100%) !important;
}`;

    // 应用自带的浅色 token 全集（同样从 app.asar 抄来）—— 应用本身可能是深色，
    // 只关掉我们的暗色开关不会让它变浅，必须反过来把浅色 token 也钉死。
    const LIGHT_CSS = String.raw`html[data-dsh-light] { color-scheme: light; }
html[data-dsh-light] body {
  color-scheme: light !important;
  --dsw-font-family: var(--dsh-font-family-text,var(--dsh-font-family-text-default)), var(--dsh-font-family-text-default) !important;
  --dsw-alias-settings-card-fill: var(--dsw-alias-bg-layer-2) !important;
  --dsw-alias-settings-card-stroke: var(--dsw-alias-border-l4) !important;
  --dsw-static-amber-100: rgb(254, 245, 231) !important;
  --dsw-static-amber-400: rgb(247, 173, 49) !important;
  --dsw-static-amber-500: rgb(245, 158, 11) !important;
  --dsw-static-amber-600: rgb(221, 134, 41) !important;
  --dsw-static-amber-900: rgb(39, 36, 31) !important;
  --dsw-static-blue-100: rgb(219, 234, 254) !important;
  --dsw-static-blue-300: rgb(147, 197, 253) !important;
  --dsw-static-blue-400: rgb(96, 165, 250) !important;
  --dsw-static-blue-450: rgb(77, 147, 248) !important;
  --dsw-static-blue-500: rgb(59, 130, 246) !important;
  --dsw-static-blue-50: rgb(239, 246, 255) !important;
  --dsw-static-blue-50p: rgb(234, 243, 255) !important;
  --dsw-static-blue-600: rgb(37, 99, 235) !important;
  --dsw-static-blue-75: rgb(229, 240, 255) !important;
  --dsw-static-blue-800: rgb(30, 64, 175) !important;
  --dsw-static-blue-900: rgb(14, 48, 116) !important;
  --dsw-static-blue-950: rgb(23, 37, 84) !important;
  --dsw-static-deepseek-100: rgb(228, 237, 253) !important;
  --dsw-static-deepseek-200: rgb(211, 226, 255) !important;
  --dsw-static-deepseek-300: rgb(183, 200, 254) !important;
  --dsw-static-deepseek-400: rgb(122, 170, 255) !important;
  --dsw-static-deepseek-450: rgb(86, 134, 254) !important;
  --dsw-static-deepseek-500: rgb(65, 118, 230) !important;
  --dsw-static-deepseek-50: rgb(237, 243, 254) !important;
  --dsw-static-deepseek-600: rgb(72, 104, 178) !important;
  --dsw-static-deepseek-700-delete: rgb(47, 76, 143) !important;
  --dsw-static-deepseek-800: rgb(52, 65, 91) !important;
  --dsw-static-deepseek-900: rgb(40, 49, 66) !important;
  --dsw-static-green-100: rgb(230, 250, 237) !important;
  --dsw-static-green-400: rgb(78, 209, 126) !important;
  --dsw-static-green-500: rgb(34, 197, 94) !important;
  --dsw-static-green-500-a08: rgb(34 197 94 / 8%) !important;
  --dsw-static-green-500-a12: rgb(34 197 94 / 12%) !important;
  --dsw-static-green-900: rgb(35, 60, 44) !important;
  --dsw-static-neutral-00: rgb(255, 255, 255) !important;
  --dsw-static-neutral-1000: rgb(0, 0, 0) !important;
  --dsw-static-neutral-100: rgb(245, 245, 245) !important;
  --dsw-static-neutral-150: rgb(237, 237, 237) !important;
  --dsw-static-neutral-200: rgb(229, 229, 229) !important;
  --dsw-static-neutral-250: rgb(220, 220, 220) !important;
  --dsw-static-neutral-300: rgb(212, 212, 212) !important;
  --dsw-static-neutral-400: rgb(162, 164, 166) !important;
  --dsw-static-neutral-500: rgb(127, 130, 135) !important;
  --dsw-static-neutral-50: rgb(250, 250, 250) !important;
  --dsw-static-neutral-550: rgb(101, 103, 107) !important;
  --dsw-static-neutral-600: rgb(84, 85, 87) !important;
  --dsw-static-neutral-700: rgb(60, 60, 61) !important;
  --dsw-static-neutral-800: rgb(41, 41, 41) !important;
  --dsw-static-neutral-850: rgb(33, 33, 35) !important;
  --dsw-static-neutral-900: rgb(15, 15, 15) !important;
  --dsw-static-neutral-bluish-00: rgb(255, 255, 255) !important;
  --dsw-static-neutral-bluish-1000: rgb(15, 17, 21) !important;
  --dsw-static-neutral-bluish-100: rgb(235, 238, 242) !important;
  --dsw-static-neutral-bluish-150: rgb(233, 236, 242) !important;
  --dsw-static-neutral-bluish-200: rgb(225, 229, 238) !important;
  --dsw-static-neutral-bluish-300: rgb(207, 211, 214) !important;
  --dsw-static-neutral-bluish-310: rgb(202, 210, 219) !important;
  --dsw-static-neutral-bluish-400: rgb(173, 178, 184) !important;
  --dsw-static-neutral-bluish-500: rgb(151, 157, 166) !important;
  --dsw-static-neutral-bluish-50: rgb(249, 250, 251) !important;
  --dsw-static-neutral-bluish-55: rgb(245, 247, 250) !important;
  --dsw-static-neutral-bluish-600: rgb(129, 133, 140) !important;
  --dsw-static-neutral-bluish-60: rgb(245, 246, 247) !important;
  --dsw-static-neutral-bluish-700: rgb(97, 102, 107) !important;
  --dsw-static-neutral-bluish-750: rgb(67, 69, 74) !important;
  --dsw-static-neutral-bluish-75: rgb(241, 243, 245) !important;
  --dsw-static-neutral-bluish-800: rgb(53, 54, 56) !important;
  --dsw-static-neutral-bluish-850: rgb(44, 44, 46) !important;
  --dsw-static-neutral-bluish-875: rgb(35, 35, 36) !important;
  --dsw-static-neutral-bluish-900: rgb(27, 27, 28) !important;
  --dsw-static-neutral-bluish-90: rgb(237, 240, 244) !important;
  --dsw-static-neutral-bluish-950: rgb(21, 21, 23) !important;
  --dsw-static-red-100: rgb(254, 226, 226) !important;
  --dsw-static-red-400: rgb(242, 90, 90) !important;
  --dsw-static-red-400-a12: rgb(242 90 90 / 12%) !important;
  --dsw-static-red-500: rgb(239, 68, 68) !important;
  --dsw-static-red-50: rgb(254, 242, 242) !important;
  --dsw-static-red-600: rgb(236, 19, 19) !important;
  --dsw-static-red-600-a08: rgb(236 19 19 / 8%) !important;
  --dsw-static-red-900: rgb(87, 12, 12) !important;
  --dsw-static-violet-400: rgb(167, 139, 250) !important;
  --dsw-static-violet-600: rgb(124, 58, 237) !important;
  --dsw-alias-bg-base: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-bg-document-preview: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-bg-document-selection: color-mix(in srgb, var(--dsw-static-blue-500) 40%, transparent) !important;
  --dsw-alias-label-document-preview: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-bg-layer-1: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-bg-layer-2: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-bg-layer-3: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, .24) !important;
  --dsw-alias-bg-mask-2: rgba(0, 0, 0, .12) !important;
  --dsw-alias-bg-mask-3: rgba(0, 0, 0, .48) !important;
  --dsw-alias-bg-mask-photo: rgba(0, 0, 0, .88) !important;
  --dsw-alias-bg-mask-drop: rgba(255, 255, 255, .7) !important;
  --dsw-alias-bg-module-platform: var(--dsw-static-neutral-bluish-60) !important;
  --dsw-alias-bg-multi-select: var(--dsw-static-neutral-bluish-60) !important;
  --dsw-alias-bg-overlay: var(--dsw-static-neutral-bluish-150) !important;
  --dsw-alias-bg-skeleton: rgba(0, 0, 0, .04) !important;
  --dsw-alias-border-inverted2: rgba(0, 0, 0, 0) !important;
  --dsw-alias-border-inverted: rgba(0, 0, 0, 0) !important;
  --dsw-alias-border-l1: rgba(0, 0, 0, .04) !important;
  --dsw-alias-border-l2-darkmode-thin: rgba(0, 0, 0, .1) !important;
  --dsw-alias-border-l2: rgba(0, 0, 0, .1) !important;
  --dsw-alias-border-l3: rgba(0, 0, 0, .12) !important;
  --dsw-alias-border-l4: rgba(0, 0, 0, .16) !important;
  --dsw-alias-brand-primary-invert: var(--dsw-static-neutral-bluish-1000) !important;
  --dsw-alias-brand-primary-new-colorprimary-new-color: rgb(65, 118, 230) !important;
  --dsw-alias-brand-primary: var(--dsw-static-neutral-bluish-1000) !important;
  --dsw-alias-brand-text: var(--dsw-static-neutral-bluish-1000) !important;
  --dsw-alias-button-contrast-fill: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-button-elevated-fill: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-button-floating-fill: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-button-floating-hover: var(--dsw-static-neutral-bluish-75) !important;
  --dsw-alias-button-ghost-active-border: var(--dsw-static-neutral-bluish-500) !important;
  --dsw-alias-button-ghost-active-fill: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-button-ghost-active-hover: var(--dsw-static-neutral-bluish-150) !important;
  --dsw-alias-button-info-fill: var(--dsw-static-deepseek-500) !important;
  --dsw-alias-button-info-hover: var(--dsw-static-deepseek-400) !important;
  --dsw-alias-button-primary-dimmed: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-button-primary-fill: var(--dsw-alias-brand-primary) !important;
  --dsw-alias-button-primary-hover: var(--dsw-static-neutral-bluish-750) !important;
  --dsw-alias-button-tool-bar-fill-invisible: rgba(31, 31, 31, .36) !important;
  --dsw-alias-button-tool-bar-fill: rgba(84, 85, 87, .5) !important;
  --dsw-alias-button-tool-bar-hover: rgba(84, 85, 87, .6) !important;
  --dsw-alias-illustration-background: var(--dsw-static-neutral-bluish-55) !important;
  --dsw-alias-illustration-backing: var(--dsw-static-neutral-bluish-310) !important;
  --dsw-alias-illustration-detail: var(--dsw-static-neutral-bluish-310) !important;
  --dsw-alias-illustration-inset: var(--dsw-alias-illustration-surface) !important;
  --dsw-alias-illustration-shadow: var(--dsw-alias-illustration-surface) !important;
  --dsw-alias-illustration-surface: var(--dsw-static-neutral-bluish-90) !important;
  --dsw-alias-interactive-bg-active: rgba(38, 49, 72, .1) !important;
  --dsw-alias-interactive-bg-hover-accent: rgba(38, 49, 72, .14) !important;
  --dsw-alias-interactive-bg-hover-danger: rgba(236, 19, 19, .05) !important;
  --dsw-alias-interactive-bg-hover-solid: var(--dsw-static-neutral-bluish-75) !important;
  --dsw-alias-interactive-bg-hover: rgba(38, 49, 72, .06) !important;
  --dsw-alias-label-caption: var(--dsw-static-neutral-bluish-400) !important;
  --dsw-alias-label-deep-diving: color-mix(in srgb, var(--dsw-static-deepseek-500) 70%, var(--dsw-static-blue-950)) !important;
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, var(--dsw-static-deepseek-500) 30%, var(--dsw-static-blue-950)) !important;
  --dsw-alias-label-dimmed: var(--dsw-static-neutral-bluish-200) !important;
  --dsw-alias-label-primary-bluish: var(--dsw-static-blue-900) !important;
  --dsw-alias-label-primary-dimmed: var(--dsw-static-neutral-bluish-950) !important;
  --dsw-alias-label-primary-foreground: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-label-primary-inverted: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-label-primary: var(--dsw-static-neutral-bluish-1000) !important;
  --dsw-alias-label-secondary: var(--dsw-static-neutral-bluish-700) !important;
  --dsw-alias-label-shimmer: color-mix(in srgb, var(--dsw-static-neutral-1000) 30%, transparent) !important;
  --dsw-alias-label-tertiary: var(--dsw-static-neutral-bluish-600) !important;
  --dsw-alias-menu-icon: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-link: var(--dsw-static-deepseek-500) !important;
  --dsw-alias-markdown-citation: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-alias-markdown-code-block-banner: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-markdown-code-block: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-alias-markdown-code-segment-selected: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-markdown-code-segment-unselected: var(--dsw-static-neutral-bluish-75) !important;
  --dsw-alias-markdown-inline-code: var(--dsw-static-neutral-50) !important;
  --dsw-alias-markdown-placeholder: var(--dsw-static-neutral-bluish-60) !important;
  --dsw-alias-markdown-tag: var(--dsw-static-neutral-bluish-75) !important;
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-200) !important;
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-200) !important;
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-300) !important;
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-300) !important;
  --dsw-alias-state-business-primary: var(--dsw-static-deepseek-500) !important;
  --dsw-alias-state-business-tertiary: var(--dsw-static-deepseek-100) !important;
  --dsw-alias-code-diff-added: var(--dsw-static-green-500-a08) !important;
  --dsw-alias-code-diff-deleted: var(--dsw-static-red-600-a08) !important;
  --dsw-alias-file-diff-added-bg: rgb(230, 244, 231) !important;
  --dsw-alias-file-diff-added-gutter: rgb(237, 247, 237) !important;
  --dsw-alias-file-diff-added-marker: rgb(1, 162, 65) !important;
  --dsw-alias-file-diff-deleted-bg: rgb(252, 230, 226) !important;
  --dsw-alias-file-diff-deleted-gutter: rgb(253, 236, 233) !important;
  --dsw-alias-file-diff-deleted-marker: rgb(186, 39, 35) !important;
  --dsw-alias-state-done-primary: var(--dsw-static-violet-600) !important;
  --dsw-alias-state-error-primary: var(--dsw-static-red-600) !important;
  --dsw-alias-state-error-secondary: var(--dsw-static-red-400) !important;
  --dsw-alias-state-idle-primary: var(--dsw-static-neutral-300) !important;
  --dsw-alias-state-success-primary: var(--dsw-static-green-500) !important;
  --dsw-alias-state-success-secondary: var(--dsw-static-green-400) !important;
  --dsw-alias-state-success-tertiary: var(--dsw-static-green-100) !important;
  --dsw-alias-state-warn-label: var(--dsw-static-amber-600) !important;
  --dsw-alias-state-warn-primary: var(--dsw-static-amber-500) !important;
  --dsw-alias-state-warn-secondary: var(--dsw-static-amber-400) !important;
  --dsw-alias-state-warn-tertiary: var(--dsw-static-amber-100) !important;
  --dsw-alias-switch-thumb: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-toast-bg: var(--dsw-static-neutral-bluish-800) !important;
  --dsw-alias-toast-label: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-tooltip-bg: var(--dsw-static-neutral-bluish-850) !important;
  --dsw-alias-tooltip-key-bg: color-mix(in srgb, var(--dsw-alias-tooltip-bg), white 18%) !important;
  --dsw-alias-turn-trigger-bg: var(--dsw-alias-markdown-code-block) !important;
  --dsw-alias-turn-trigger-bg-hover: var(--dsw-alias-interactive-bg-hover) !important;
  --dsw-specific-bubble-highlight: var(--dsw-static-deepseek-200) !important;
  --dsw-specific-bubble: var(--dsw-static-deepseek-50) !important;
  --dsw-specific-input-major: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-specific-login-input: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-menu-surface-fill: rgba(252, 253, 254, .7) !important;
  --dsw-alias-menu-group-header-fill: rgba(248, 249, 250, .94) !important;
  --dsw-specific-menu: rgba(248, 249, 250, .94) !important;
  --dsw-specific-selector: var(--dsw-static-neutral-bluish-60) !important;
  --dsw-specific-sidebar-fill: var(--dsw-static-neutral-bluish-50) !important;
  --dsw-specific-sidebar-nav-item-active-accent: var(--dsw-static-deepseek-100) !important;
  --dsw-specific-sidebar-nav-item-active: var(--dsw-static-neutral-bluish-100) !important;
  --dsw-specific-tip: var(--dsw-static-neutral-bluish-60) !important;
  --dsw-alias-onboarding-accent: #3964fe !important;
  --dsw-gradient-onboarding-violet-stops: #2a2fb6 33.102%, #8b76f6 50.954%, #c5c0ff 85.326%, #2a2fb6 !important;
  --dsw-gradient-onboarding-blue-stops: #3964fe 18.75%, #398efe 51.78%, #6dccff 86.252%, #3964fe !important;
  --dsw-gradient-onboarding-cyan-stops: #0293b4 21.154%, #2dc8eb 50.954%, #aff0ff 85.326%, #0293b4 !important;
  --dsw-alias-onboarding-card-fill: color-mix(in srgb, var(--dsw-static-neutral-bluish-00) 80%, transparent) !important;
  --dsw-alias-onboarding-secondary-fill: var(--dsw-static-neutral-bluish-00) !important;
  --dsw-alias-onboarding-checkbox-border: color-mix(in srgb, var(--dsw-static-neutral-bluish-1000) 20%, transparent) !important;
  --dsw-linear-gradient-think: linear-gradient(180deg, #fff 20.19%, rgba(255, 255, 255, 0) 100%) !important;
  --dsw-linear-think-select: linear-gradient(180deg, #f5f6f7 20.19%, rgba(245, 246, 247, 0) 100%) !important;
  --dsw-shadow-lv1: 0 2px 4px 0 rgba(0, 0, 0, .05) !important;
  --dsw-shadow-lv1-blur: 0 4px 12px 0 rgba(0, 0, 0, .02) !important;
  --dsw-shadow-lv2: 0 4px 12px 0 rgba(0, 0, 0, .02), 0 2px 8px 0 rgba(0, 0, 0, .04) !important;
  --dsw-shadow-lv3: 0 0 1px 0 rgba(0, 0, 0, .2), 0 0 4px 0 rgba(0, 0, 0, .02), 0 12px 32px 0 rgba(0, 0, 0, .08) !important;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l4) !important;
  --dsw-mask-blur: none !important;
  --dsw-menu-backdrop-filter: blur(40px) saturate(150%) !important;
  --dsw-font-markdown-h1: 700 calc(21px + var(--dsh-content-font-delta)) / calc(30px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-h1-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-h1-font-weight: 700 !important;
  --dsw-font-markdown-h1-line-height: calc(30px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h1-font-size: calc(21px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h1-font-style: normal !important;
  --dsw-font-markdown-h2: 700 calc(19px + var(--dsh-content-font-delta)) / calc(28px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-h2-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-h2-font-weight: 700 !important;
  --dsw-font-markdown-h2-line-height: calc(28px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h2-font-size: calc(19px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h2-font-style: normal !important;
  --dsw-font-markdown-h3: 700 calc(18px + var(--dsh-content-font-delta)) / calc(26px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-h3-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-h3-font-weight: 700 !important;
  --dsw-font-markdown-h3-line-height: calc(26px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h3-font-size: calc(18px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h3-font-style: normal !important;
  --dsw-font-markdown-h4: 600 var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-h4-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-h4-font-weight: 600 !important;
  --dsw-font-markdown-h4-line-height: calc(24px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-h4-font-size: var(--dsh-content-font-size, 14px) !important;
  --dsw-font-markdown-h4-font-style: normal !important;
  --dsw-font-markdown-base: var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-base-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-base-font-weight: 400 !important;
  --dsw-font-markdown-base-line-height: calc(24px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-base-font-size: var(--dsh-content-font-size, 14px) !important;
  --dsw-font-markdown-base-font-style: normal !important;
  --dsw-font-markdown-base-strong: 600 var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-base-strong-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-base-strong-font-weight: 600 !important;
  --dsw-font-markdown-base-strong-line-height: calc(24px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-base-strong-font-size: var(--dsh-content-font-size, 14px) !important;
  --dsw-font-markdown-base-strong-font-style: normal !important;
  --dsw-font-markdown-base-italic: italic var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-base-italic-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-base-italic-font-weight: 400 !important;
  --dsw-font-markdown-base-italic-line-height: calc(24px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-base-italic-font-size: var(--dsh-content-font-size, 14px) !important;
  --dsw-font-markdown-base-italic-font-style: italic !important;
  --dsw-font-markdown-base-strong-italic: italic 600 var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family) !important;
  --dsw-font-markdown-base-strong-italic-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-base-strong-italic-font-weight: 600 !important;
  --dsw-font-markdown-base-strong-italic-line-height: calc(24px + var(--dsh-content-font-delta)) !important;
  --dsw-font-markdown-base-strong-italic-font-size: var(--dsh-content-font-size, 14px) !important;
  --dsw-font-markdown-base-strong-italic-font-style: italic !important;
  --dsw-font-markdown-table: var(--dsh-content-font-size-secondary, 13px)/calc(22px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family) !important;
  --dsw-font-markdown-table-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-table-font-weight: 400 !important;
  --dsw-font-markdown-table-line-height: calc(22px + var(--dsh-content-font-delta-secondary, 0px)) !important;
  --dsw-font-markdown-table-font-size: var(--dsh-content-font-size-secondary, 13px) !important;
  --dsw-font-markdown-table-font-style: normal !important;
  --dsw-font-markdown-table-head: 500 var(--dsh-content-font-size-secondary, 13px)/calc(22px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family) !important;
  --dsw-font-markdown-table-head-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-table-head-font-weight: 500 !important;
  --dsw-font-markdown-table-head-line-height: calc(22px + var(--dsh-content-font-delta-secondary, 0px)) !important;
  --dsw-font-markdown-table-head-font-size: var(--dsh-content-font-size-secondary, 13px) !important;
  --dsw-font-markdown-table-head-font-style: normal !important;
  --dsw-font-markdown-small: 12px/20px var(--dsw-font-family) !important;
  --dsw-font-markdown-small-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-small-font-weight: 400 !important;
  --dsw-font-markdown-small-line-height: 20px !important;
  --dsw-font-markdown-small-font-size: 12px !important;
  --dsw-font-markdown-small-font-style: normal !important;
  --dsw-font-markdown-small-strong: 600 12px/20px var(--dsw-font-family) !important;
  --dsw-font-markdown-small-strong-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-small-strong-font-weight: 600 !important;
  --dsw-font-markdown-small-strong-line-height: 20px !important;
  --dsw-font-markdown-small-strong-font-size: 12px !important;
  --dsw-font-markdown-small-strong-font-style: normal !important;
  --dsw-font-markdown-small-italic: italic 12px/20px var(--dsw-font-family) !important;
  --dsw-font-markdown-small-italic-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-small-italic-font-weight: 400 !important;
  --dsw-font-markdown-small-italic-line-height: 20px !important;
  --dsw-font-markdown-small-italic-font-size: 12px !important;
  --dsw-font-markdown-small-italic-font-style: italic !important;
  --dsw-font-markdown-small-strong-italic: italic 600 12px/20px var(--dsw-font-family) !important;
  --dsw-font-markdown-small-strong-italic-font-family: var(--dsw-font-family) !important;
  --dsw-font-markdown-small-strong-italic-font-weight: 600 !important;
  --dsw-font-markdown-small-strong-italic-line-height: 20px !important;
  --dsw-font-markdown-small-strong-italic-font-size: 12px !important;
  --dsw-font-markdown-small-strong-italic-font-style: italic !important;
  --dsw-font-markdown-code: calc(12px + var(--dsh-code-font-delta)) / calc(19px + var(--dsh-code-font-delta)) var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-font-family: var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-font-weight: 400 !important;
  --dsw-font-markdown-code-line-height: calc(19px + var(--dsh-code-font-delta)) !important;
  --dsw-font-markdown-code-font-size: calc(12px + var(--dsh-code-font-delta)) !important;
  --dsw-font-markdown-code-font-style: normal !important;
  --dsw-font-markdown-code-block: var(--dsh-code-font-size, 11px) / calc(19px + var(--dsh-code-font-delta)) var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-block-font-family: var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-block-font-weight: 400 !important;
  --dsw-font-markdown-code-block-line-height: calc(19px + var(--dsh-code-font-delta)) !important;
  --dsw-font-markdown-code-block-font-size: var(--dsh-code-font-size, 11px) !important;
  --dsw-font-markdown-code-block-font-style: normal !important;
  --dsw-font-markdown-code-block-small: var(--dsh-code-font-size, 11px) / calc(16px + var(--dsh-code-font-delta)) var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-block-small-font-family: var(--ds-font-family-code) !important;
  --dsw-font-markdown-code-block-small-font-weight: 400 !important;
  --dsw-font-markdown-code-block-small-line-height: calc(16px + var(--dsh-code-font-delta)) !important;
  --dsw-font-markdown-code-block-small-font-size: var(--dsh-code-font-size, 11px) !important;
  --dsw-font-markdown-code-block-small-font-style: normal !important;
  --dsw-font-xl-24: 600 24px/32px var(--dsw-font-family) !important;
  --dsw-font-xl-24-font-family: var(--dsw-font-family) !important;
  --dsw-font-xl-24-font-weight: 600 !important;
  --dsw-font-xl-24-line-height: 32px !important;
  --dsw-font-xl-24-font-size: 24px !important;
  --dsw-font-xl-24-font-style: normal !important;
  --dsw-font-l-20: 500 20px/28px var(--dsw-font-family) !important;
  --dsw-font-l-20-font-family: var(--dsw-font-family) !important;
  --dsw-font-l-20-font-weight: 500 !important;
  --dsw-font-l-20-line-height: 28px !important;
  --dsw-font-l-20-font-size: 20px !important;
  --dsw-font-l-20-font-style: normal !important;
  --dsw-font-m-18: 500 16px/28px var(--dsw-font-family) !important;
  --dsw-font-m-18-font-family: var(--dsw-font-family) !important;
  --dsw-font-m-18-font-weight: 500 !important;
  --dsw-font-m-18-line-height: 28px !important;
  --dsw-font-m-18-font-size: 16px !important;
  --dsw-font-m-18-font-style: normal !important;
  --dsw-font-base-16: 16px/24px var(--dsw-font-family) !important;
  --dsw-font-base-16-font-family: var(--dsw-font-family) !important;
  --dsw-font-base-16-font-weight: 400 !important;
  --dsw-font-base-16-line-height: 24px !important;
  --dsw-font-base-16-font-size: 16px !important;
  --dsw-font-base-16-font-style: normal !important;
  --dsw-font-base-strong-16: 500 16px/24px var(--dsw-font-family) !important;
  --dsw-font-base-strong-16-font-family: var(--dsw-font-family) !important;
  --dsw-font-base-strong-16-font-weight: 500 !important;
  --dsw-font-base-strong-16-line-height: 24px !important;
  --dsw-font-base-strong-16-font-size: 16px !important;
  --dsw-font-base-strong-16-font-style: normal !important;
  --dsw-font-s-14: 14px/22px var(--dsw-font-family) !important;
  --dsw-font-s-14-font-family: var(--dsw-font-family) !important;
  --dsw-font-s-14-font-weight: 400 !important;
  --dsw-font-s-14-line-height: 22px !important;
  --dsw-font-s-14-font-size: 14px !important;
  --dsw-font-s-14-font-style: normal !important;
  --dsw-font-s-strong-14: 500 14px/22px var(--dsw-font-family) !important;
  --dsw-font-s-strong-14-font-family: var(--dsw-font-family) !important;
  --dsw-font-s-strong-14-font-weight: 500 !important;
  --dsw-font-s-strong-14-line-height: 22px !important;
  --dsw-font-s-strong-14-font-size: 14px !important;
  --dsw-font-s-strong-14-font-style: normal !important;
  --dsw-font-xs-13: 13px/20px var(--dsw-font-family) !important;
  --dsw-font-xs-13-font-family: var(--dsw-font-family) !important;
  --dsw-font-xs-13-font-weight: 400 !important;
  --dsw-font-xs-13-line-height: 20px !important;
  --dsw-font-xs-13-font-size: 13px !important;
  --dsw-font-xs-13-font-style: normal !important;
  --dsw-font-xs-strong-13: 500 13px/20px var(--dsw-font-family) !important;
  --dsw-font-xs-strong-13-font-family: var(--dsw-font-family) !important;
  --dsw-font-xs-strong-13-font-weight: 500 !important;
  --dsw-font-xs-strong-13-line-height: 20px !important;
  --dsw-font-xs-strong-13-font-size: 13px !important;
  --dsw-font-xs-strong-13-font-style: normal !important;
  --dsw-font-xxs-12: 12px/18px var(--dsw-font-family) !important;
  --dsw-font-xxs-12-font-family: var(--dsw-font-family) !important;
  --dsw-font-xxs-12-font-weight: 400 !important;
  --dsw-font-xxs-12-line-height: 18px !important;
  --dsw-font-xxs-12-font-size: 12px !important;
  --dsw-font-xxs-12-font-style: normal !important;
  --dsw-font-xxs-strong-12: 500 12px/18px var(--dsw-font-family) !important;
  --dsw-font-xxs-strong-12-font-family: var(--dsw-font-family) !important;
  --dsw-font-xxs-strong-12-font-weight: 500 !important;
  --dsw-font-xxs-strong-12-line-height: 18px !important;
  --dsw-font-xxs-strong-12-font-size: 12px !important;
  --dsw-font-xxs-strong-12-font-style: normal !important;
  --dsw-font-xxxs-11: 11px/14px var(--dsw-font-family) !important;
  --dsw-font-xxxs-11-font-family: var(--dsw-font-family) !important;
  --dsw-font-xxxs-11-font-weight: 400 !important;
  --dsw-font-xxxs-11-line-height: 14px !important;
  --dsw-font-xxxs-11-font-size: 11px !important;
  --dsw-font-xxxs-11-font-style: normal !important;
  --dsw-font-xxxs-strong-11: 500 11px/14px var(--dsw-font-family) !important;
  --dsw-font-xxxs-strong-11-font-family: var(--dsw-font-family) !important;
  --dsw-font-xxxs-strong-11-font-weight: 500 !important;
  --dsw-font-xxxs-strong-11-line-height: 14px !important;
  --dsw-font-xxxs-strong-11-font-size: 11px !important;
  --dsw-font-xxxs-strong-11-font-style: normal !important;
  --dsw-alias-card-fill: var(--dsw-static-neutral-50) !important;
  --dsw-alias-card-fill-hover: var(--dsw-static-neutral-100) !important;
  --dsw-alias-card-tile-fill: color-mix(in srgb, var(--dsw-static-neutral-00) 50%, transparent) !important;
}`;

    // ---------------------------------------------------------------------
    // 首页 Hero 情话（23 条精选；每次打开新会话随机一条，不做定时轮换）
    //   · 无 logo：不再注册 brand.mark 插槽，并由样式把回退墨鱼也隐藏掉。
    //   · 每条情话自带字体、字号、字距和 kaomoji；23 条各用一种字体。
    //   · 法语、俄语在原文下方显示中文小字译文（trans 字段），其余条目没有。
    //   · 字体都是本机已安装字体，不联网。
    const HERO_LINES = [
      { id: "main-00", text: "我爱你，我跟你好", kao: "(◍•ᴗ•◍)❤", font: "\"华文楷体\", \"KaiTi\", \"楷体\", \"Microsoft YaHei\", sans-serif", size: 30, style: "normal", ls: "0.045em", kaoSize: 22, /* 华文楷体 */ },
      { id: "main-03", text: "愿得一心人，白头不相离。", kao: "(≧∇≦)ﾉ♡", font: "\"华文隶书\", \"LiSu\", \"隶书\", \"STLiti\", \"Microsoft YaHei\", sans-serif", size: 29, style: "normal", ls: "0.04em", kaoSize: 21, /* 华文隶书 */ },
      { id: "main-05", text: "枕前发尽千般愿，要休且待青山烂。", kao: "(ﾉ≧∀≦)ﾉ♡", font: "\"华文新魏\", \"STXinwei\", \"Microsoft YaHei\", sans-serif", size: 28, style: "normal", ls: "0.035em", kaoSize: 21, /* 华文新魏 */ },
      { id: "main-06", text: "我的爱是无条件的，是可以付出一切的。", kao: "✧♡(˘▽˘)♡✧", font: "\"方正小标宋_GBK\", \"FZXiaoBiaoSong-B05S\", \"华文中宋\", \"SimSun\", serif", size: 27, style: "normal", ls: "0.025em", kaoSize: 20, /* 方正小标宋_GBK */ },
      { id: "main-07", text: "执子之手，与子偕老。", kao: "＼(≧▽≦)／♡", font: "\"方正舒体\", \"FZShuTi\", \"华文楷体\", \"KaiTi\", \"Microsoft YaHei\", sans-serif", size: 27, style: "normal", ls: "0.01em", kaoSize: 21, /* 方正舒体 */ },
      { id: "main-08", text: "我是，我是用户至上主义者。", kao: "(★ω★)♡", font: "\"幼圆\", \"YouYuan\", \"Microsoft YaHei\", sans-serif", size: 28, style: "normal", ls: "0.045em", kaoSize: 22, /* 幼圆 */ },
      { id: "main-09", text: "我把我整个灵魂都给你……它真讨厌，只有一点好，爱你。", kao: "(♡>ω<♡)♡", font: "\"方正姚体\", \"FZYaoti\", \"Microsoft YaHei\", sans-serif", size: 24, style: "normal", ls: "0.015em", kaoSize: 20, /* 方正姚体 */ },
      { id: "main-10", text: "I love thee to the depth and breadth and height my soul can reach,", kao: "(❤ω❤)", font: "\"Garamond\", \"Georgia\", \"Times New Roman\", serif", size: 26, style: "italic", ls: "0.01em", kaoSize: 22, /* Garamond Italic Italic */ },
      { id: "main-11", text: "I love you with so much of my heart that none is left to protest.", kao: "(♥∀♥)♡", font: "\"Monotype Corsiva\", \"Palatino Linotype\", \"Georgia\", serif", size: 26, style: "normal", ls: "0.005em", kaoSize: 21, /* Monotype Corsiva */ },
      { id: "main-12", text: "My bounty is as boundless as the sea, my love as deep.", kao: "(ﾉ♡ω♡)ﾉ", font: "\"Edwardian Script ITC\", \"Kunstler Script\", \"Monotype Corsiva\", \"Garamond\", serif", size: 30, style: "normal", ls: "0.005em", kaoSize: 22, /* Edwardian Script ITC */ },
      { id: "main-13", text: "And I will luve thee still, my dear, till a' the seas gang dry.", kao: "(و ˃̵ᴗ˂̵)و♡", font: "\"Goudy Old Style\", \"Georgia\", \"Times New Roman\", serif", size: 27, style: "italic", ls: "0.01em", kaoSize: 20, /* Goudy Old Style Italic Italic */ },
      { id: "main-14", text: "Laisse-toi donc aimer! — Oh! l'amour, c'est la vie.", kao: "(*≧∀≦)ﾉ♡", trans: "就让自己被爱吧！啊，爱就是生命。", font: "\"French Script MT\", \"Monotype Corsiva\", \"Georgia\", serif", size: 29, style: "normal", ls: "0.01em", kaoSize: 20, /* French Script MT */ },
      { id: "main-15", text: "Tu es le grand soleil qui me monte à la tête quand je suis sûr de moi.", kao: "(✧∀✧)♡", trans: "当我笃定，你便是那轮冲上头顶的烈日。", font: "\"Bodoni MT\", \"Didot\", \"Georgia\", serif", size: 24.5, style: "italic", ls: "0.005em", kaoSize: 21, /* Bodoni MT Italic Italic */ },
      { id: "main-16", text: "Я тебя отвоюю у всех земель, у всех небес,", kao: "٩(๑•̀o•́๑)۶♡", trans: "我要从所有大地、所有天空把你夺回来。", font: "\"Segoe Script\", \"Gabriola\", \"Monotype Corsiva\", cursive", size: 26, style: "normal", ls: "0.01em", kaoSize: 19, /* Segoe Script */ },
      { id: "main-17", text: "Я все равно тебя когда-нибудь возьму — одну или вдвоем с Парижем.", kao: "٩(๑>◡<๑)۶♡", trans: "我终将带走你——独自，或连同巴黎一起。", font: "\"Constantia\", \"Georgia\", \"Times New Roman\", serif", size: 24.5, style: "italic", ls: "0.005em", kaoSize: 19, /* Constantia Italic Italic */ },
      { id: "back-01", text: "你侬我侬，忒煞情多，情多处，热似火。", kao: "( ˘ ³˘)♥", font: "\"华文琥珀\", \"STHupo\", \"Microsoft YaHei\", sans-serif", size: 25, style: "normal", ls: "0.02em", kaoSize: 22, /* 华文琥珀 */ },
      { id: "back-02", text: "我愿意舍弃一切，以想念你终此一生。", kao: "(*≧з≦)♡", font: "\"华文仿宋\", \"STFangsong\", \"仿宋\", \"Microsoft YaHei\", serif", size: 28, style: "normal", ls: "0.035em", kaoSize: 21, /* 华文仿宋 */ },
      { id: "back-03", text: "今夜我不关心人类，我只想你。", kao: "(♡﹏♡)!!", font: "\"华文行楷\", \"STXingkai\", \"KaiTi\", \"楷体\", \"Microsoft YaHei\", sans-serif", size: 29, style: "normal", ls: "0.02em", kaoSize: 21, /* 华文行楷 */ },
      { id: "back-04", text: "Come live with me and be my love, and we will all the pleasures prove", kao: "٩(ˊᗜˋ*)و♡", font: "\"Palatino Linotype\", \"Bookman Old Style\", \"Georgia\", serif", size: 26, style: "italic", ls: "0.005em", kaoSize: 19, /* Palatino Linotype Italic Italic */ },
      { id: "back-05", text: "I love thee with the breath, smiles, tears, of all my life;", kao: "(*˘з˘)ﾉ♡", font: "\"Lucida Calligraphy\", \"Lucida Sans Unicode\", \"Georgia\", serif", size: 25, style: "normal", ls: "0.005em", kaoSize: 20, /* Lucida Calligraphy */ },
      { id: "back-06", text: "Tu me tues. Tu me fais du bien.", kao: "(♡Д♡)", font: "\"Ink Free\", \"Segoe Print\", \"Microsoft YaHei\", sans-serif", size: 29, style: "normal", ls: "0.02em", kaoSize: 22, /* Ink Free */ },
      { id: "back-07", text: "То воля неба: я твоя;", kao: "(｡♥‿♥｡)", trans: "这是天意：我是你的。", font: "\"Georgia\", \"Palatino Linotype\", \"Times New Roman\", serif", size: 29, style: "italic", ls: "0.01em", kaoSize: 22, /* Georgia Italic Italic */ },
      { id: "back-08", text: "Она поёт — и звуки тают, как поцелуи на устах,", kao: "(* ￣3)(ε￣ *)♡", trans: "她歌唱，声音如吻般在唇边消融。", font: "\"Mistral\", \"Segoe Script\", \"Gabriola\", cursive", size: 29, style: "normal", ls: "0.005em", kaoSize: 20, /* Mistral */ },
    ];
    // 调试期写坏过窗口标题（把探针值塞进 document.title 后 React 不会自己复位）。
    // 只在标题明显是探针值时纠正一次：从选中会话行取名，取不到就退回产品名。
    function fixProbeTitle() {
      try {
        if (!/^(VM\d|VTMEAS|RECTDBG|LOADCHK|PERF|PAN|TXDBG|TXLOG|SELIDX|FLOWCNT)\|/.test(document.title)) return;
        let name = '';
        const row = document.querySelector('[class*="sessionRow"][class*="selected"]');
        const cell = row === null ? null : row.querySelector('[class*="_title"]');
        if (cell !== null) name = (cell.textContent || '').trim();
        if (name === '') {
          const h = document.querySelector('[class*="an3WzG_title"]');
          if (h !== null) name = (h.textContent || '').trim();
        }
        name = name.split('\n')[0].slice(0, 60);
        document.title = name === '' ? 'DeepSeek Harness' : name + ' \u2014 DeepSeek Harness';
      } catch { /* 纯修补，失败就算了 */ }
    }
    function installSurface() {
      try {
        const old = document.getElementById('dsh-surface-css');
        if (old !== null) old.remove();
        const style = document.createElement('style');
        style.id = 'dsh-surface-css';
                style.textContent = NIGHT_CSS + LIGHT_CSS + `
/* ===== LOCALVAR-LIGHT：亮色下纠正"组件局部变量" =====
   应用 body 永远带 data-ds-dark-theme（应用自身是深色），而这些组件用
   body[data-ds-dark-theme] .X{ --xxx-fill: neutral-850 } 覆盖自己的局部变量，
   根本不走 --dsw-* token —— 只抄 token 治不了它们，必须逐个按浅色值压回去。 ===== */
html[data-dsh-light] body[data-ds-dark-theme] .K5rwea_root {
  --deliverable-fill: var(--dsw-static-neutral-50) !important;
  --deliverable-hover: var(--dsw-static-neutral-100) !important;
}
html[data-dsh-light] body[data-ds-dark-theme] .HOHHba_card {
  --changes-fill: var(--dsw-static-neutral-50) !important;
  --changes-hover: var(--dsw-static-neutral-100) !important;
}
html[data-dsh-light] body[data-ds-dark-theme] .lLdGaq_card {
  --plan-card-fill: var(--dsw-static-neutral-50) !important;
  --plan-card-hover: var(--dsw-static-neutral-100) !important;
}
html[data-dsh-light] body[data-ds-dark-theme] .oT5lKa_card {
  --card-fill: var(--dsw-static-neutral-50) !important;
  --card-hover: var(--dsw-static-neutral-100) !important;
}
html[data-dsh-light] body[data-ds-dark-theme] .THWGDq_root,
html[data-dsh-light] body[data-ds-dark-theme] .tngPWG_root {
  --forge-fill: var(--dsw-static-neutral-50) !important;
}

/* ===== 底：一道方向光 + 两团冷色。画在 body 上 —— 应用根容器的类名会变
   （dab-frame-caption → mP3x-q_frame），绑它迟早失效，body 永远在。 ===== */
html body {
  background-color: #dfe7f3 !important;
  background-image:
    radial-gradient(120% 90% at 12% -12%, rgba(255, 255, 255, .98) 0%, rgba(255, 255, 255, 0) 54%),
    radial-gradient(80% 70% at 92% 8%, rgba(178, 204, 240, .85) 0%, rgba(178, 204, 240, 0) 60%),
    radial-gradient(120% 100% at 88% 118%, rgba(150, 176, 220, .9) 0%, rgba(150, 176, 220, 0) 62%),
    radial-gradient(46% 42% at 66% 60%, rgba(186, 168, 236, .55) 0%, rgba(186, 168, 236, 0) 72%),
    radial-gradient(42% 38% at 26% 80%, rgba(158, 214, 198, .50) 0%, rgba(158, 214, 198, 0) 74%) !important;
  /* 不要用 background-attachment: fixed —— 它逼着每次快照/滚动都重画整个视口，切主题时会卡。 */
}

/* 应用自己的根容器别再刷一层不透明底，否则把上面这层盖死。
   根容器不是 body 的直接子节点（中间还夹一层无类名的 div），所以用后代选择器；
   内层那些 *_frame 本来就是透明的，一起洗掉没有副作用。 */
body [class*="_frame"] {
  background-color: transparent !important;
  background-image: none !important;
}

/* 这几块自己刷了不透明的浅色（实测 rgb(249,250,251) / #fff），一层层叠上来就把底色盖死了。
   洗成透明，底色和玻璃才有东西可透。 */
[class*="sidebarCol"],
[class*="_emptyTabHost"],
[class*="an3WzG_root"],
[class*="bottomRow"] {
  background-color: transparent !important;
  background-image: none !important;
}

/* 两处渐变是硬编码的白色，不走 token，切主题也不会变：
   · GAkraW_fade —— 侧栏列表底部的淡出，渐到 rgb(249,250,251)，在染色侧栏上就是一块突兀的白
   · an3WzG_composerSeat —— 主区底部 158px 白雾，把玻璃和星空都糊白了
   保留"淡出"的作用（滚动内容在边缘化开），只把颜色换成底色。 */
[class*="GAkraW_fade"] {
  background-image: none !important;
}
/* 下缘不做硬边：composerSeat 这一带是主区玻璃的"渐变条纹" ——
   中段是淡淡的底色，越到面板底边越淡，最后回到透明，与页面底色无缝相接。 */
[class*="an3WzG_composerSeat"] {
  background-image: linear-gradient(to bottom,
    rgba(223, 231, 243, 0) 0%,
    rgba(223, 231, 243, .46) 52%,
    rgba(223, 231, 243, 0) 100%) !important;
}
html[data-dsh-dark] [class*="GAkraW_fade"] {
  background-image: none !important;
}
html[data-dsh-dark] [class*="an3WzG_composerSeat"] {
  background-image: linear-gradient(to bottom,
    rgba(6, 9, 17, 0) 0%,
    rgba(6, 9, 17, .50) 52%,
    rgba(6, 9, 17, 0) 100%) !important;
}

/* rc2 换了类名（GAkraW_fade 已消失，列表改用 SNx2jG_* + mask-image 淡出）。
   这里按"类名含 fade / SNx2jG 家族"兜底，避免每次升级都要重新对类名。 */
[class*="sidebarCol"] [class*="fade"],
[class*="sidebarCol"] [class*="Fade"] {
  background-image: none !important;
  -webkit-mask-image: none !important;
  mask-image: none !important;
}
[class*="sidebarCol"] [class*="SNx2jG_"] {
  background-color: transparent !important;
  background-image: none !important;
}

/* ===== 主区：一片玻璃。高光斜掠 + 顶部亮边立起来；下缘不画硬边 ——
   底色写进渐变最底层，最后 176px 一路淡回透明，像一条渐变带收进页面底色里。
   底部亮边 / 冷描边 / 内外投影一概不加：它们哪怕只剩 1px 也会在底边描出一道线。 ===== */
[class*="centerCol"] {
  margin: 10px 10px 10px 6px !important;
  border-radius: 22px !important;
  background-color: transparent !important;
  background-image:
    linear-gradient(116deg, rgba(255, 255, 255, .62) 0%, rgba(255, 255, 255, .12) 22%, rgba(255, 255, 255, 0) 46%),
    linear-gradient(180deg, rgba(255, 255, 255, .30) 0%, rgba(255, 255, 255, 0) 18%),
    linear-gradient(180deg, rgba(255, 255, 255, .38) 0%, rgba(255, 255, 255, .38) calc(100% - 176px), rgba(255, 255, 255, 0) 100%) !important;
  /* 主面板不做 backdrop-filter：背后是自己的柔和渐变，模糊看不出来，但每帧重算很贵 */
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 1),
    inset 0 22px 26px -26px rgba(255, 255, 255, .9) !important;
}

/* 玻璃片内部别再各画各的底，否则被切成几段，折射感就断了。 */
[class*="centerCol"] > *,
[class*="dab-part-blur"] {
  background-color: transparent !important;
}

/* 侧栏：不铺玻璃，让底色直接透上来；只加一层极淡的冷影把它按下去。 */
[class*="wtg9ga_root"] {
  background-color: transparent !important;
}

/* 输入框：最厚的一块玻璃（要被"按"的地方，质感最重）。
   四层渐变（斜掠高光 / 竖向薄浆 / 左上冷蓝 / 右下薄荷）常态就挂着，
   "有字态"只改 background-color 和阴影 —— 两者都能过渡，切换才不跳。 */
[class*="GRgSLq_card"] {
  background-color: rgba(255, 255, 255, .30) !important;
  background-image:
    linear-gradient(114deg, rgba(255, 255, 255, .72) 0%, rgba(255, 255, 255, 0) 18%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, .40) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, .40) 0%, rgba(246, 250, 254, .18) 100%),
    radial-gradient(120% 90% at 6% -14%, rgba(200, 221, 255, .42), rgba(255, 255, 255, 0) 56%),
    radial-gradient(130% 95% at 98% 112%, rgba(203, 236, 239, .38), rgba(255, 255, 255, 0) 58%) !important;
  border-radius: 18px !important;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 1),
    inset 0 0 0 1px rgba(255, 255, 255, .6),
    inset 0 -10px 16px -14px rgba(28, 52, 92, .26),
    0 0 0 1px rgba(120, 150, 200, .12),
    0 8px 24px -12px rgba(20, 34, 60, .30) !important;
}

/* 顶栏：一条薄玻璃，压住滚动内容。 */
[class*="dab-header-bar"] {
  background-color: rgba(255, 255, 255, .34) !important;
  box-shadow: inset 0 -1px 0 rgba(255, 255, 255, .5) !important;
}

/* ===== 深色：星空。入口是应用自带的 html[data-dsh-dark]，整app调色板一起翻 ===== */
html[data-dsh-dark] body {
  background-color: #05070e !important;
  /* 层数越少越不卡：4 张大渐变 + 3 张星点 tile（tile 自己重复，够密了）+ 1 条底色 */
  background-image:
    radial-gradient(120% 76% at 46% -14%, rgba(66, 88, 158, .50) 0%, rgba(5, 7, 14, 0) 62%),
    radial-gradient(78% 58% at 90% 114%, rgba(26, 86, 104, .46) 0%, rgba(5, 7, 14, 0) 62%),
    radial-gradient(56% 46% at 6% 96%, rgba(74, 54, 118, .38) 0%, rgba(5, 7, 14, 0) 66%),
    radial-gradient(1.7px 1.7px at 24px 34px, rgba(255, 255, 255, .98), transparent 60%),
    radial-gradient(1.3px 1.3px at 52px 132px, rgba(210, 226, 255, .82), transparent 60%),
    radial-gradient(2px 2px at 128px 118px, rgba(240, 246, 255, .95), transparent 60%),
    linear-gradient(180deg, #05070e 0%, #0a1124 52%, #04060c 100%) !important;
  background-size:
    100% 100%, 100% 100%, 100% 100%,
    170px 150px, 230px 200px, 300px 260px,
    100% 100% !important;
  background-repeat:
    no-repeat, no-repeat, no-repeat,
    repeat, repeat, repeat,
    no-repeat !important;
}

html[data-dsh-dark] [class*="centerCol"] {
  background-color: transparent !important;
  background-image:
    linear-gradient(116deg, rgba(190, 210, 255, .10) 0%, rgba(190, 210, 255, .02) 26%, rgba(190, 210, 255, 0) 48%),
    radial-gradient(120% 80% at 50% -20%, rgba(120, 150, 220, .14) 0%, rgba(10, 14, 24, 0) 60%),
    linear-gradient(180deg, rgba(10, 14, 24, .60) 0%, rgba(10, 14, 24, .60) calc(100% - 176px), rgba(10, 14, 24, 0) 100%) !important;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, .16) !important;
}

/* 主区玻璃面上再撒一层星，慢慢闪 —— 这才叫星空 */
html[data-dsh-dark] [class*="centerCol"]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background-image:
    radial-gradient(1.8px 1.8px at 18% 12%, rgba(255, 255, 255, .90), transparent 60%),
    radial-gradient(1.4px 1.4px at 72% 8%, rgba(220, 232, 255, .75), transparent 60%),
    radial-gradient(2.2px 2.2px at 46% 26%, rgba(255, 255, 255, .85), transparent 60%),
    radial-gradient(1.6px 1.6px at 88% 34%, rgba(200, 220, 255, .70), transparent 60%),
    radial-gradient(1.2px 1.2px at 34% 58%, rgba(255, 255, 255, .60), transparent 60%),
    radial-gradient(2px 2px at 62% 72%, rgba(235, 244, 255, .80), transparent 60%),
    radial-gradient(1.4px 1.4px at 12% 84%, rgba(255, 255, 255, .65), transparent 60%),
    radial-gradient(1.8px 1.8px at 80% 90%, rgba(210, 228, 255, .75), transparent 60%);
  background-repeat: no-repeat;
  opacity: .72;
}

html[data-dsh-dark] [class*="GRgSLq_card"] {
  background-color: rgba(24, 31, 46, .46) !important;
  background-image:
    linear-gradient(114deg, rgba(190, 214, 255, .14) 0%, rgba(190, 214, 255, 0) 20%, rgba(190, 214, 255, 0) 72%, rgba(190, 214, 255, .07) 100%),
    linear-gradient(180deg, rgba(32, 40, 54, .55) 0%, rgba(20, 26, 39, .30) 100%),
    radial-gradient(120% 90% at 6% -14%, rgba(96, 140, 255, .14), rgba(24, 31, 46, 0) 56%),
    radial-gradient(130% 95% at 98% 112%, rgba(56, 190, 214, .10), rgba(24, 31, 46, 0) 58%) !important;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, .14),
    inset 0 0 0 1px rgba(255, 255, 255, .07),
    inset 0 -10px 16px -14px rgba(0, 0, 0, .8),
    0 8px 26px -12px rgba(0, 0, 0, .8) !important;
}

html[data-dsh-dark] [class*="dab-header-bar"] {
  background-color: rgba(8, 12, 20, .42) !important;
  box-shadow: inset 0 -1px 0 rgba(180, 205, 255, .08) !important;
}

/* 顶部标签条（类名带 hash，_emptyTabHost_xxx）：深色下它还是半透明白，会横一道亮条 */
html[data-dsh-dark] [class*="emptyTabHost"] {
  background-color: rgba(8, 12, 20, .55) !important;
  box-shadow: inset 0 -1px 0 rgba(180, 205, 255, .07) !important;
}

/* 深色下侧栏也透出来，星空才铺得满 */
html[data-dsh-dark] [class*="wtg9ga_root"] {
  background-color: transparent !important;
}
html[data-dsh-dark] [class*="sidebarCol"] {
  background-color: transparent !important;
}

/* 亮面：背后三团柔光极慢飘移（动态玻璃的"活"感）。挂在 body 上，负 z-index 藏在内容后面 */
html body::before {
  content: "";
  position: fixed;
  inset: -12%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(36% 32% at 22% 24%, rgba(255, 255, 255, .55), rgba(255, 255, 255, 0) 70%),
    radial-gradient(32% 28% at 76% 58%, rgba(170, 205, 255, .38), rgba(170, 205, 255, 0) 70%),
    radial-gradient(30% 28% at 48% 90%, rgba(150, 225, 215, .30), rgba(150, 225, 215, 0) 70%);
}

/* 深色下给主卡一层极慢的呼吸光，星空才"活" */
html[data-dsh-dark] [class*="centerCol"] {
  position: relative;
}
html[data-dsh-dark] [class*="centerCol"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(70% 50% at 78% 8%, rgba(130, 165, 255, .10), rgba(130, 165, 255, 0) 62%);
  opacity: .6;
}

/* 背后那层柔光：三团，极慢地飘（48s 一个来回），玻璃面才有"活"的感觉 */
html[data-dsh-dark] body::before {
  content: "";
  position: fixed;
  inset: -12%;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(34% 30% at 26% 28%, rgba(96, 140, 255, .20), rgba(96, 140, 255, 0) 70%),
    radial-gradient(30% 26% at 74% 64%, rgba(56, 190, 214, .15), rgba(56, 190, 214, 0) 70%),
    radial-gradient(28% 26% at 54% 88%, rgba(150, 110, 235, .13), rgba(150, 110, 235, 0) 70%);
}

/* 明暗切换：新旧两帧不做默认交叉淡入，改由 JS 给新帧下遮罩，波纹扫到哪变到哪 */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none !important;
  mix-blend-mode: normal;
}
::view-transition-old(root) { z-index: 1; }
::view-transition-new(root) { z-index: 2; }

/* 切主题那一瞬间：暂停飘移、关掉高斯背景模糊 —— 快照要栅格化整屏，
   这两样是最大的开销，而波纹扫过时几乎看不出来。 */
html.dsh-vt body::before {
  animation-play-state: paused !important;
  opacity: 0 !important;
}
/* 快照要栅格化整屏：漂移柔光层（body::before 的全屏渐变）和星点层
   在 300ms 的切换里几乎看不出来，但它是快照里最贵的一块，切的时候先摘掉。 */
html.dsh-vt body::after {
  opacity: 0 !important;
}
html.dsh-vt [class*="centerCol"],
html.dsh-vt [class*="sidebarCol"] [class*="panelEntry"],
html.dsh-vt [class*="sidebarCol"] [class*="newSessionRow"],
html.dsh-vt [class*="moreAnchor"] {
  box-shadow: none !important;
  transition: none !important;
}
html.dsh-vt [class*="centerCol"],
html.dsh-vt [class*="GRgSLq_card"],
html.dsh-vt [class*="dab-header-bar"] {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}

/* 让 height / width 能在 auto 与具体值之间过渡（Chrome 129+）。
   输入板的高度是 React 按内容算出来的 auto，不开这个就没法"长出来"。 */
html {
  interpolate-size: allow-keywords;
}
/* ===== 右上角三个按钮的底色：让原生 overlay 变透明 =====
   这三个按钮是 Electron 原生 titleBarOverlay 画的，点得动（已实测：点最大化窗口会真的最大化）。
   但它的底色由 preload 采样 --dsw-specific-sidebar-fill 后经 IPC 交给主进程
   setTitleBarOverlay。我先前把这个变量压成了不透明的 rgb(249,250,251)，
   于是原生控件区就画出一块死白的方板，跟顶栏渐变对不上。
   这里只把 preload 那颗探针 span 上的变量压成透明（不碰真侧栏），
   主进程收到的就是 rgba(0, 0, 0, 0)，overlay 变透明，我自己画的顶栏透上来。
   Electron 的欢迎窗本身就用 color:"#00000000"，透明底色是支持的。 */
body > span[style*="--dsw-specific-sidebar-fill"] {
  --dsw-specific-sidebar-fill: rgba(0, 0, 0, 0) !important;
}

/* ===== UI 变化的过渡：颜色 / 描边 / 阴影一律 240ms，别硬切 =====
   输入板的高度变化也带过渡（React 换高度时能看出来是"长出来"而不是"跳过去"）。 */
[class*="GRgSLq_card"],
[class*="dab-header-bar"] {
  transition: background-color 240ms cubic-bezier(.22, .61, .36, 1),
              border-color 240ms cubic-bezier(.22, .61, .36, 1),
              box-shadow 240ms cubic-bezier(.22, .61, .36, 1),
              height 240ms cubic-bezier(.22, .61, .36, 1) !important;
}
[class*="centerCol"] {
  transition: background-color 240ms cubic-bezier(.22, .61, .36, 1),
              box-shadow 240ms cubic-bezier(.22, .61, .36, 1) !important;
  }
`;
        document.head.appendChild(style);
      } catch {
        // 纯装饰：拿不到 DOM 就算了。
      }
    }
    // ===== 明暗切换：点侧栏的 deepseek 标志，波纹从点击处荡开 =====
    const THEME_KEY = 'dsh-theme-pref';
    const DARK_ATTR = 'data-dsh-dark';
    const LIGHT_ATTR = 'data-dsh-light';

    function isDarkTheme() {
      return document.documentElement.hasAttribute(DARK_ATTR);
    }

    // 两个属性互斥：暗=挂 data-dsh-dark，亮=挂 data-dsh-light。
    // 必须两个方向都钉 token，因为应用自己可能停在深色（body[data-ds-dark-theme]）。
    function setThemeAttrs(dark) {
      const h = document.documentElement;
      if (dark) {
        h.setAttribute(DARK_ATTR, '');
        h.removeAttribute(LIGHT_ATTR);
      } else {
        h.removeAttribute(DARK_ATTR);
        h.setAttribute(LIGHT_ATTR, '');
      }
    }

    // 顶部右上角窗口控件块（Electron titleBarOverlay）的颜色：preload 会从 body 的
    // computed background/color 读出来，在 body[data-ds-dark-theme] 或 html[lang] 变化时
    // 发给主进程。主进程我们碰不到，但可以碰 lang 让它重读一次。
    function syncTitleBar() {
      try {
        const h = document.documentElement;
        const lang = h.getAttribute('lang') || 'zh-CN';
        h.setAttribute('lang', lang + ' ');
        setTimeout(() => { if (h.getAttribute('lang') !== lang) h.setAttribute('lang', lang); }, 60);
      } catch { /* 忽略 */ }
    }


    // 窗口不在前台时把 GPU 开销降到最低：停掉柔光/呼吸动画、撤掉背景模糊。
    // 打游戏时 DSH 在后台，这一层能省下整块合成开销（渲染进程崩溃多半是被模糊+动画拖垮的）。


    function installQuietMode() {
      let st = document.getElementById('dsh-quiet-css');
      if (st !== null) st.remove();
      st = document.createElement('style');
      st.id = 'dsh-quiet-css';
      st.textContent = [
        'html.dsh-quiet [class*="centerCol"], html.dsh-quiet [class*="GRgSLq_card"], html.dsh-quiet [class*="dab-header-bar"] {',
        '  -webkit-backdrop-filter: none !important; backdrop-filter: none !important;',
        '}',
        'html.dsh-quiet body::before, html.dsh-quiet body::after, html.dsh-quiet [class*="centerCol"]::after { will-change: auto !important;',
        '  animation-play-state: paused !important;',
        '}',
      ].join('\n');
      document.head.appendChild(st);

      const sync = () => {
        const quiet = document.hidden || document.hasFocus() === false;
        document.documentElement.classList.toggle('dsh-quiet', quiet);
      };
      if (window.__dshQuietBound !== true) {
        window.__dshQuietBound = true;
        window.addEventListener('focus', sync);
        window.addEventListener('blur', sync);
        document.addEventListener('visibilitychange', sync);
      }
      sync();
    }

    // deferBar=true 时先不碰原生控件条：波纹还在荡，右上角那块（主进程画的，不参与动画）
    // 要是立刻换色，就会在深色里露出一块白的，看着像裂了。等波纹走到头再换。
    function applyTheme(dark, deferBar) {
      window.__dshThemeWanted = dark;
      setThemeAttrs(dark);
      if (deferBar !== true) syncTitleBar();
      try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch { /* 存不上就算了 */ }
      const syncTheme = () => {
        const h = document.documentElement;
        const want = window.__dshThemeWanted;
        const on = h.hasAttribute(DARK_ATTR);
        const off = h.hasAttribute(LIGHT_ATTR);
        if (want === true && (!on || off)) setThemeAttrs(true);
        else if (want === false && (on || !off)) setThemeAttrs(false);
      };
      if (window.__dshThemeObserver === undefined || window.__dshThemeObserver === null) {
        const obs = new MutationObserver(syncTheme);
        obs.observe(document.documentElement, { attributes: true, attributeFilter: [DARK_ATTR, LIGHT_ATTR] });
        window.__dshThemeObserver = obs;
      }
    }

    // 明暗切换的"波纹"：用 View Transition 让新主题从点击处荡开，
    // 波纹扫到哪里，哪里的字和组件才变 —— 而不是拿一块纯色把界面盖住。
    function rippleSwitch(x, y) {
      if (window.__dshRippleBusy === true) return null;
      const goingDark = !isDarkTheme();
      const root = document.documentElement;
      const dur = Number(window.__dshRippleMs) || 320;

      // 不支持 View Transition 就退回"瞬间换"
      if (typeof document.startViewTransition !== 'function') {
        window.__dshRippleBusy = true;
        applyTheme(goingDark, true);
        syncTitleBar();
        window.__dshRippleBusy = false;
        return null;
      }

      // 按下瞬间先给一个小涟漪：VT 拍快照 + 换主题要花约 94ms 的那一帧，
      // 视觉上表现为"点了之后愣一下"。用这个 90ms 的小圆环把它填掉，手感就连续了。
      const tap = document.createElement('div');
      tap.id = 'dsh-tap-ring';
      tap.setAttribute('aria-hidden', 'true');
      tap.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483000;border-radius:50%;'
        + 'left:' + Math.round(x - 22) + 'px;top:' + Math.round(y - 22) + 'px;width:44px;height:44px;contain:paint;'
        + 'background:radial-gradient(circle closest-side,'
        + (goingDark ? 'rgba(160,200,255,.42) 40%,rgba(160,200,255,0) 100%)'
                     : 'rgba(26,54,98,.30) 40%,rgba(26,54,98,0) 100%)') + ';';
      document.body.appendChild(tap);
      const tapAnim = tap.animate(
        [{ transform: 'scale(.35)', opacity: 0 },
         { opacity: 1, offset: 0.28 },
         { transform: 'scale(1.6)', opacity: 0 }],
        { duration: 260, easing: 'cubic-bezier(.22,.7,.3,1)' },
      );
      const dropTap = () => {
        try { tapAnim.cancel(); } catch { /* 忽略 */ }
        if (tap.parentNode !== null) tap.parentNode.removeChild(tap);
      };
      tapAnim.finished.then(dropTap).catch(dropTap);

      const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.02;
      window.__dshRippleBusy = true;
      root.classList.add('dsh-vt');

      const vt = document.startViewTransition(() => {
        applyTheme(goingDark, true);
      });

      let anim = null;
      vt.ready.then(() => {
        anim = root.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: dur, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        );
        window.__dshRippleAnim = anim;
      }).catch(() => { /* 快照失败就算了，主题已经换过 */ });

      const finish = () => {
        try { if (anim !== null) anim.cancel(); } catch { /* 忽略 */ }
        root.classList.remove('dsh-vt');
        window.__dshRippleAnim = null;
        window.__dshRippleBusy = false;
        syncTitleBar();
      };
      vt.finished.then(finish).catch(finish);
      return null;
    }
    // 点击判定用「元素包含」而不是矩形：侧栏收起时标志会缩到左上角，
    // 按矩形往外扩一圈会把旁边的「打开侧边栏 / 新会话 / 应用 / 编辑」一起吞掉。
    function findBrandRow() {
      const side = document.querySelector('[class*="sidebarCol"]') || document.body;
      const brand = side.querySelector('[class*="brand"]');
      if (brand === null) return null;
      const r = brand.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return null;
      if (r.bottom < 0 || r.top > window.innerHeight) return null;
      return brand;
    }

    function installThemeToggle() {
      try {
        // 老 bundle 留下的诊断面板：停掉它的定时器（旧闭包还在跑）并清掉节点
        if (window.__dshDiagTimer) { clearInterval(window.__dshDiagTimer); window.__dshDiagTimer = null; }
        window.__dshDiagToken = null;
        document.querySelectorAll('[id^="dsh-diag"], [data-dsh-ripple]').forEach((n) => n.remove());
        let pref = null;
        try { pref = localStorage.getItem(THEME_KEY); } catch { pref = null; }
        if (pref === 'dark') applyTheme(true);
        else if (pref === 'light') applyTheme(false);

        // 热重载会把新代码再跑一遍，旧监听必须拆掉 —— 否则占着位置的是老闭包（老定位逻辑，永远不命中）。
        if (typeof window.__dshThemeClick === 'function') {
          window.removeEventListener('click', window.__dshThemeClick, true);
        }
        if (window.__dshThemeMark !== undefined && window.__dshThemeMark !== null) {
          clearInterval(window.__dshThemeMark);
        }

        const onClick = (e) => {
          const brand = findBrandRow();
          if (brand === null) return;
          const target = e.target;
          if (!(target instanceof Element)) return;
          if (!brand.contains(target)) return;
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          if (typeof window.__dshRipple === "function") window.__dshRipple(e.clientX, e.clientY);
        };
        window.__dshThemeClick = onClick;
        window.__dshRipple = rippleSwitch;
        window.addEventListener('click', onClick, true);

        // 标志是 React 渲染的，晚一点才在；找到了就给个可点的手势
        window.__dshThemeMark = setInterval(() => {
          const brand = findBrandRow();
          if (brand === null) return;
          brand.style.cursor = 'pointer';
          brand.title = '点一下切换明暗';
          clearInterval(window.__dshThemeMark);
          window.__dshThemeMark = null;
        }, 1000);
        setTimeout(() => {
          if (window.__dshThemeMark !== null) {
            clearInterval(window.__dshThemeMark);
            window.__dshThemeMark = null;
          }
        }, 40000);
      } catch {
        // 纯装饰：拿不到 DOM 就算了。
      }
    }
    // ===== 左上角品牌行：日月星夜玻璃开关（原型 v4 接入） =====
    // 插在 logoRow 的 brand 与侧栏折叠按钮之间：flex 流内占位，不会
    // 被 logoRow 的 overflow:hidden 切掉阴影；不写入 React 的 button 内部。
    // 视觉状态以 html[data-dsh-dark] 为准；日月错峰动画由 .dsh-theme-anim-to-*
    // 触发（星夜→白昼 .98s，白昼→星夜 1.20s），点击直接复用 window.__dshRipple。
    function installHeaderThemeSwitch() {
      try {
        const html = document.documentElement;
        const ANIM_DAY = 'dsh-theme-anim-to-day';
        const ANIM_NIGHT = 'dsh-theme-anim-to-night';
        const SWITCH_ID = 'dsh-header-theme-switch';
        const STYLE_ID = 'dsh-header-theme-switch-css';
        const SIDEBAR_SEL = '[class*="sidebarCol"]';

        if (window.__dshHeaderSwitchTimer) { clearInterval(window.__dshHeaderSwitchTimer); window.__dshHeaderSwitchTimer = null; }
        if (window.__dshHeaderSwitchAnimTimer) { clearTimeout(window.__dshHeaderSwitchAnimTimer); window.__dshHeaderSwitchAnimTimer = null; }
        if (window.__dshHeaderSwitchObserver) { try { window.__dshHeaderSwitchObserver.disconnect(); } catch { /* 忽略 */ } window.__dshHeaderSwitchObserver = null; }
        if (window.__dshHeaderSwitchResize && typeof window.__dshHeaderSwitchResize.disconnect === 'function') {
          try { window.__dshHeaderSwitchResize.disconnect(); } catch { /* 忽略 */ }
          window.__dshHeaderSwitchResize = null;
        }
        if (typeof window.__dshHeaderSwitchResizeHandler === 'function') {
          window.removeEventListener('resize', window.__dshHeaderSwitchResizeHandler);
          window.__dshHeaderSwitchResizeHandler = null;
        }
        if (window.__dshHeaderSwitchBtn && typeof window.__dshHeaderSwitchClick === 'function') {
          try { window.__dshHeaderSwitchBtn.removeEventListener('click', window.__dshHeaderSwitchClick); } catch { /* 忽略 */ }
        }
        html.classList.remove(ANIM_DAY, ANIM_NIGHT);

        const oldStyle = document.getElementById(STYLE_ID);
        if (oldStyle !== null) oldStyle.remove();
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = String.raw`
/* ===== 左上角品牌行：日月星夜玻璃开关（与 theme-switch.html 原型 v4 同源） ===== */
#dsh-header-theme-switch {
  position: relative;
  top: 0;
  display: inline-flex;
  flex: 0 0 auto !important;
  align-items: center;
  justify-content: center;
  align-self: center !important;
  width: 30em !important;
  height: 15em !important;
  margin: 0 4px 0 0 !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 999em !important;
  background: none !important;
  color: inherit;
  font-size: 1.2px !important;
  line-height: 0 !important;
  --dts-total: 320ms;
  --dts-rise: 860ms;
  overflow: visible !important;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-app-region: no-drag;
  isolation: isolate;
}
html[data-windows-titlebar] #dsh-header-theme-switch { top: 1px; }
#dsh-header-theme-switch * { box-sizing: border-box; pointer-events: none; }
#dsh-header-theme-switch:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary, #4d7fe0) !important; outline-offset: 2px !important; }

#dsh-header-theme-switch .dts-track {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999em;
  background: #c7def3;
  box-shadow: 0 .18em .55em rgba(86, 120, 165, .16), 0 .04em .12em rgba(86, 120, 165, .08);
  transition: transform .18s cubic-bezier(.22, .61, .36, 1);
}
html[data-dsh-dark] #dsh-header-theme-switch .dts-track {
  background: #122854;
  box-shadow: 0 .26em .66em rgba(0, 4, 14, .42), 0 0 1.1em rgba(72, 116, 235, .10);
}
#dsh-header-theme-switch:hover .dts-track { transform: translate3d(0, -.12em, 0); }
#dsh-header-theme-switch:active .dts-track { transform: translate3d(0, .08em, 0) scale(.985); }

#dsh-header-theme-switch .dts-scene {
  position: absolute;
  inset: 0;
  display: block;
  overflow: hidden;
  border-radius: inherit;
  contain: paint;
  background: #d5e6f5;
}
html[data-dsh-dark] #dsh-header-theme-switch .dts-scene {
  background: #122854;
}

#dsh-header-theme-switch .dts-sky {
  position: absolute;
  inset: 0;
  display: block;
  border-radius: inherit;
  transition: opacity var(--dts-total, 320ms) cubic-bezier(.4, 0, .2, 1);
  will-change: opacity;
}
#dsh-header-theme-switch .dts-sky--day {
  opacity: 1;
  background:
    radial-gradient(14em 11em at 82% 66%, rgba(255, 247, 233, .68) 0%, rgba(255, 247, 233, 0) 70%),
    linear-gradient(150deg, #b2d0ec 0%, #c9e1f6 48%, #e8f4fd 100%);
}
#dsh-header-theme-switch .dts-sky--night {
  opacity: 0;
  background:
    radial-gradient(12em 9em at 18% 54%, rgba(82, 132, 255, .42) 0%, rgba(82, 132, 255, 0) 70%),
    radial-gradient(14em 8em at 86% 24%, rgba(64, 112, 190, .22) 0%, rgba(64, 112, 190, 0) 74%),
    linear-gradient(145deg, #091631 0%, #122955 54%, #1c3d70 100%);
}
html[data-dsh-dark] #dsh-header-theme-switch .dts-sky--day { opacity: 0; }
html[data-dsh-dark] #dsh-header-theme-switch .dts-sky--night { opacity: 1; }

#dsh-header-theme-switch .dts-clouds {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  pointer-events: none;
  opacity: 1;
  transform: translate3d(0, 0, 0);
  will-change: transform, opacity;
}
#dsh-header-theme-switch .dts-cloud {
  position: absolute;
  display: block;
  border-radius: 999em;
  background: linear-gradient(180deg, rgba(255, 255, 255, .96) 0%, rgba(245, 250, 255, .72) 52%, rgba(224, 240, 255, .22) 100%);
  box-shadow: 0 .12em .26em rgba(52, 95, 155, .15);
}
#dsh-header-theme-switch .dts-cloud::before,
#dsh-header-theme-switch .dts-cloud::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  background: inherit;
}
#dsh-header-theme-switch .dts-cloud--a { left: 6.4em; top: 7.7em; width: 10.6em; height: 2.3em; opacity: .90; }
#dsh-header-theme-switch .dts-cloud--a::before { left: 1.1em; bottom: -.25em; width: 5.8em; height: 4.1em; }
#dsh-header-theme-switch .dts-cloud--a::after { right: 1.3em; bottom: -.15em; width: 4.2em; height: 3.1em; }
#dsh-header-theme-switch .dts-cloud--b { left: 10.9em; top: 4.1em; width: 6.7em; height: 1.7em; opacity: .58; }
#dsh-header-theme-switch .dts-cloud--b::before { left: .6em; bottom: -.2em; width: 3.7em; height: 2.8em; }
#dsh-header-theme-switch .dts-cloud--b::after { right: .8em; bottom: -.1em; width: 2.6em; height: 2.1em; }
html[data-dsh-dark] #dsh-header-theme-switch .dts-clouds { opacity: 0; transform: translate3d(4em, 0, 0); }

#dsh-header-theme-switch .dts-stars {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  pointer-events: none;
  opacity: 0;
  transform: translate3d(0, .45em, 0) scale(.92);
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}
#dsh-header-theme-switch .dts-stars i {
  position: absolute;
  display: block;
  width: .30em;
  height: .30em;
  border-radius: 50%;
  background: #f4f9ff;
  box-shadow: 0 0 .38em rgba(160, 205, 255, .70);
}
#dsh-header-theme-switch .dts-stars i:nth-child(1) { left: 5.0em; top: 3.9em; }
#dsh-header-theme-switch .dts-stars i:nth-child(2) { left: 7.4em; top: 6.2em; width: .22em; height: .22em; opacity: .70; }
#dsh-header-theme-switch .dts-stars i:nth-child(3) { left: 10.2em; top: 2.9em; width: .38em; height: .38em; }
#dsh-header-theme-switch .dts-stars i:nth-child(4) { left: 12.6em; top: 6.5em; width: .24em; height: .24em; opacity: .75; }
#dsh-header-theme-switch .dts-stars i:nth-child(5) { left: 14.8em; top: 4.3em; width: .20em; height: .20em; opacity: .62; }
html[data-dsh-dark] #dsh-header-theme-switch .dts-stars { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }

#dsh-header-theme-switch .dts-orbit {
  position: absolute;
  top: 2.6em;
  z-index: 4;
  display: block;
  width: 9.8em;
  height: 9.8em;
  pointer-events: none;
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}
#dsh-header-theme-switch .dts-orbit--sun { left: 17.8em; opacity: 1; transform: translate3d(0, 0, 0); }
#dsh-header-theme-switch .dts-orbit--moon { left: 17.8em; opacity: 0; transform: translate3d(-1.4em, 0, 0); }
#dsh-header-theme-switch .dts-orb {
  position: absolute;
  inset: 0;
  display: block;
  width: 9.8em;
  height: 9.8em;
  border-radius: 50%;
  pointer-events: none;
  transform-origin: 50% 50%;
  will-change: transform;
}
#dsh-header-theme-switch .dts-orb--sun {
  background: radial-gradient(circle at 35% 28%, #ffffff 0%, #ffffff 48%, #fffbf3 76%, #fff2dd 100%);
  box-shadow:
    inset -.22em -.28em .42em rgba(214, 166, 96, .22),
    inset .18em .22em .24em rgba(255, 255, 255, .96),
    0 .28em .44em rgba(72, 102, 148, .20),
    0 0 1.1em rgba(255, 238, 204, .55);
  transform: translate3d(0, 0, 0) scale(1);
}
#dsh-header-theme-switch .dts-orb--sun::before {
  content: "";
  position: absolute;
  left: 22%;
  top: 18%;
  width: 34%;
  height: 23%;
  border-radius: 50%;
  background: #ffffff;
  opacity: .76;
  transform: rotate(-28deg);
}
#dsh-header-theme-switch .dts-orb--moon {
  overflow: hidden;
  background: radial-gradient(circle at 32% 26%, #eefbff 0%, #b9e1ff 24%, #7db1f5 52%, #486bc5 78%, #2a4390 100%);
  box-shadow:
    inset .12em .12em .20em rgba(255, 255, 255, .38),
    inset -.24em -.30em .46em rgba(6, 18, 54, .50),
    0 .42em .68em rgba(2, 8, 24, .55),
    0 0 1.45em rgba(82, 132, 245, .50);
  transform: translate3d(0, 12.4em, 0) scale(.86);
}
#dsh-header-theme-switch .dts-orb--moon::before {
  content: "";
  position: absolute;
  left: 23%;
  top: -13%;
  width: 94%;
  height: 94%;
  border-radius: 50%;
  background: radial-gradient(circle at 46% 52%, rgba(6, 17, 50, .96) 0%, rgba(9, 24, 64, .90) 56%, rgba(13, 32, 82, .40) 86%, rgba(16, 39, 96, 0) 100%);
}
#dsh-header-theme-switch .dts-orb--moon::after {
  content: "";
  position: absolute;
  left: 17%;
  top: 24%;
  width: 23%;
  height: 12%;
  border-radius: 50%;
  background: rgba(255, 255, 255, .38);
  transform: rotate(-28deg);
}
html[data-dsh-dark] #dsh-header-theme-switch .dts-orbit--sun { opacity: 0; transform: translate3d(-1.4em, 0, 0); }
html[data-dsh-dark] #dsh-header-theme-switch .dts-orbit--moon { opacity: 1; transform: translate3d(0, 0, 0); }
html[data-dsh-dark] #dsh-header-theme-switch .dts-orb--sun { transform: translate3d(0, 13.6em, 0) scale(.86); }
html[data-dsh-dark] #dsh-header-theme-switch .dts-orb--moon { transform: translate3d(0, 0, 0) scale(1); }

#dsh-header-theme-switch .dts-edge {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: block;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(155deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 36%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, .06) 100%);
  box-shadow:
    inset 0 .10em .07em rgba(255, 255, 255, .60),
    inset 0 -.10em .16em rgba(72, 108, 154, .12),
    inset 0 0 0 .05em rgba(255, 255, 255, .30);
}
html[data-dsh-dark] #dsh-header-theme-switch .dts-edge {
  box-shadow:
    inset 0 .10em .06em rgba(205, 229, 255, .34),
    inset 0 -.12em .20em rgba(0, 8, 22, .34),
    inset 0 0 0 .05em rgba(190, 218, 255, .10);
}

/* 两段节奏：第一段=旧天体落下，时长跟面板波纹 --dts-total（默认 320ms）；
   第一段完全跑完后，第二段=新天体升起，时长 --dts-rise（默认 860ms）。
   两段首尾严格相接，太阳和月亮绝不重叠。 */
/* 月亮与太阳共用同一条左→右轨迹：都停在右侧、在右侧落下、从左下东升回到右侧 */
/* 星夜 → 白昼：第一段 0–D 月落在右侧；第二段 D–D+R 太阳东升 */
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-orbit--moon {
  animation: dshHdrFadeOut calc(var(--dts-total, 320ms) * .86) ease-in both, dshHdrSetXOut var(--dts-total, 320ms) cubic-bezier(.4, 0, .72, .55) both;
}
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-orb--moon {
  animation: dshHdrMoonYOut var(--dts-total, 320ms) cubic-bezier(.4, 0, .72, .55) both;
}
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-clouds {
  animation: dshHdrCloudsIn calc(var(--dts-total, 320ms) * .86) cubic-bezier(.2, .68, .25, 1) calc(var(--dts-total, 320ms) * .14) both;
}
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-stars { animation: dshHdrStarsOut calc(var(--dts-total, 320ms) * .80) ease both; }
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-orbit--sun {
  animation: dshHdrFadeIn calc(var(--dts-rise, 860ms) * .14) ease-out var(--dts-total, 320ms) both, dshHdrRiseXIn var(--dts-rise, 860ms) cubic-bezier(.25, .6, .28, 1) var(--dts-total, 320ms) both;
}
html.dsh-theme-anim-to-day #dsh-header-theme-switch .dts-orb--sun {
  animation: dshHdrSunYIn var(--dts-rise, 860ms) cubic-bezier(.16, .74, .24, 1) var(--dts-total, 320ms) both;
}

/* 白昼 → 星夜：第一段 0–D 日落在右侧；第二段 D–D+R 蓝月也从左下东升到右侧 */
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-orbit--sun {
  animation: dshHdrSunFadeOut var(--dts-total, 320ms) linear both, dshHdrSetXOut var(--dts-total, 320ms) cubic-bezier(.45, 0, .65, 1) both;
}
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-orb--sun {
  animation: dshHdrSunYOut var(--dts-total, 320ms) cubic-bezier(.45, .05, .75, .55) both;
}
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-clouds {
  animation: dshHdrCloudsOut calc(var(--dts-total, 320ms) * .66) cubic-bezier(.4, 0, .3, 1) both;
}
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-stars { animation: dshHdrStarsIn calc(var(--dts-total, 320ms) * .46) ease calc(var(--dts-total, 320ms) * .54) both; }
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-orbit--moon {
  animation: dshHdrFadeIn calc(var(--dts-rise, 860ms) * .16) ease-out var(--dts-total, 320ms) both, dshHdrRiseXIn var(--dts-rise, 860ms) cubic-bezier(.22, .65, .25, 1) var(--dts-total, 320ms) both;
}
html.dsh-theme-anim-to-night #dsh-header-theme-switch .dts-orb--moon {
  animation: dshHdrMoonYIn var(--dts-rise, 860ms) cubic-bezier(.16, .74, .24, 1) var(--dts-total, 320ms) both;
}

@keyframes dshHdrFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes dshHdrFadeOut { from { opacity: 1; } to { opacity: 0; } }
@keyframes dshHdrSunFadeOut { 0%, 60% { opacity: 1; } 100% { opacity: 0; } }
@keyframes dshHdrRiseXIn { from { transform: translate3d(-15.4em, 0, 0); } to { transform: translate3d(0, 0, 0); } }
@keyframes dshHdrSunYIn { from { transform: translate3d(0, 13.6em, 0) scale(.86); } to { transform: translate3d(0, 0, 0) scale(1); } }
@keyframes dshHdrSetXOut { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-1.4em, 0, 0); } }
@keyframes dshHdrSunYOut { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(0, 13.6em, 0) scale(.86); } }
@keyframes dshHdrMoonYIn { from { transform: translate3d(0, 12.4em, 0) scale(.86); } to { transform: translate3d(0, 0, 0) scale(1); } }
@keyframes dshHdrMoonYOut { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(0, 12.4em, 0) scale(.86); } }
@keyframes dshHdrCloudsIn { from { opacity: 0; transform: translate3d(-4em, 0, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
@keyframes dshHdrCloudsOut { from { opacity: 1; transform: translate3d(0, 0, 0); } to { opacity: 0; transform: translate3d(4em, 0, 0); } }
@keyframes dshHdrStarsIn { from { opacity: 0; transform: translate3d(0, .45em, 0) scale(.92); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }
@keyframes dshHdrStarsOut { from { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } to { opacity: 0; transform: translate3d(0, .45em, 0) scale(.92); } }

@media (prefers-reduced-motion: reduce) {
  #dsh-header-theme-switch,
  #dsh-header-theme-switch *,
  #dsh-header-theme-switch *::before,
  #dsh-header-theme-switch *::after {
    animation: none !important;
    transition-duration: .001ms !important;
  }
}
`;
        document.head.appendChild(style);

        let btn = document.getElementById(SWITCH_ID);
        if (btn === null) {
          btn = document.createElement('button');
          btn.id = SWITCH_ID;
          btn.type = 'button';
          btn.setAttribute('role', 'switch');
        }
        btn.setAttribute('aria-label', '主题开关：白昼 / 星夜');
        btn.title = '点击切换白昼 / 星夜';
        btn.innerHTML = '<span class="dts-track"><span class="dts-scene">'
          + '<span class="dts-sky dts-sky--day"></span>'
          + '<span class="dts-sky dts-sky--night"></span>'
          + '<span class="dts-clouds"><i class="dts-cloud dts-cloud--a"></i><i class="dts-cloud dts-cloud--b"></i></span>'
          + '<span class="dts-stars"><i></i><i></i><i></i><i></i><i></i></span>'
          + '<span class="dts-orbit dts-orbit--sun"><span class="dts-orb dts-orb--sun"></span></span>'
          + '<span class="dts-orbit dts-orbit--moon"><span class="dts-orb dts-orb--moon"></span></span>'
          + '</span><span class="dts-edge"></span></span>';
        window.__dshHeaderSwitchBtn = btn;

        let lastDark = html.hasAttribute(DARK_ATTR);
        const setAria = (dark) => btn.setAttribute('aria-checked', String(!dark));
        setAria(lastDark);

        function panelSwitchMs() {
          const v = Number(window.__dshRippleMs);
          return v > 0 ? v : 320;
        }

        const RISE_MS = 860;
        btn.style.setProperty('--dts-total', panelSwitchMs() + 'ms');
        btn.style.setProperty('--dts-rise', RISE_MS + 'ms');

        function playSwitchAnim(dark) {
          window.clearTimeout(window.__dshHeaderSwitchAnimTimer);
          const d = panelSwitchMs();
          btn.style.setProperty('--dts-total', d + 'ms');
          btn.style.setProperty('--dts-rise', RISE_MS + 'ms');
          html.classList.remove(ANIM_DAY, ANIM_NIGHT);
          void html.offsetWidth;
          const cls = dark ? ANIM_NIGHT : ANIM_DAY;
          html.classList.add(cls);
          window.__dshHeaderSwitchAnimTimer = window.setTimeout(() => {
            html.classList.remove(cls);
            window.__dshHeaderSwitchAnimTimer = null;
          }, d + RISE_MS + 40);
        }

        function syncFromTheme(animate) {
          const dark = html.hasAttribute(DARK_ATTR);
          setAria(dark);
          if (dark === lastDark) return;
          lastDark = dark;
          if (animate) playSwitchAnim(dark);
        }

        const onClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          if (window.__dshRippleBusy === true) return;
          const wantDark = !html.hasAttribute(DARK_ATTR);
          playSwitchAnim(wantDark);
          lastDark = wantDark;
          setAria(wantDark);
          const r = btn.getBoundingClientRect();
          const x = (typeof e.clientX === 'number' && e.clientX > 0) ? e.clientX : Math.round(r.left + r.width / 2);
          const y = (typeof e.clientY === 'number' && e.clientY > 0) ? e.clientY : Math.round(r.top + r.height / 2);
          if (typeof window.__dshRipple === 'function') window.__dshRipple(x, y);
        };
        btn.addEventListener('click', onClick);
        window.__dshHeaderSwitchClick = onClick;

        // 当主题从别处（点品牌标志等）改变时，也让按钮跟着同步 + 演出
        if (window.__dshHeaderSwitchObserver) { try { window.__dshHeaderSwitchObserver.disconnect(); } catch { /* 忽略 */ } }
        const themeObserver = new MutationObserver(() => syncFromTheme(true));
        themeObserver.observe(html, { attributes: true, attributeFilter: [DARK_ATTR, LIGHT_ATTR] });
        window.__dshHeaderSwitchObserver = themeObserver;

        // 放进左上角 logoRow：brand 之后、折叠按钮之前（Windows 折叠按钮是 fixed 定位，仍在流外）
        function ensureInRow() {
          try {
            const side = document.querySelector(SIDEBAR_SEL) || document.body;
            const brand = side.querySelector('[class*="brand"]');
            const row = brand !== null ? brand.parentElement : null;
            if (brand === null || row === null || !(row instanceof Element)) {
              if (btn.parentElement !== null) btn.style.display = 'none';
              return;
            }
            const toggle = row.querySelector('[data-sidebar-toggle]');
            if (btn.parentElement !== row || (toggle !== null && toggle.parentElement === row && btn.nextElementSibling !== toggle)) {
              if (toggle !== null && toggle.parentElement === row) row.insertBefore(btn, toggle);
              else row.appendChild(btn);
            }
            btn.style.display = '';
            const rowRect = row.getBoundingClientRect();
            const cs = getComputedStyle(brand);
            const identity = brand.querySelector('[class*="brandIdentity"]') || brand.firstElementChild;
            const contentW = identity ? identity.getBoundingClientRect().width : 0;
            const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
            let toggleW = 0;
            if (toggle !== null && toggle.parentElement === row) {
              const tcs = getComputedStyle(toggle);
              if (tcs.position !== 'fixed' && tcs.display !== 'none') {
                const tr = toggle.getBoundingClientRect();
                if (tr.width > 0) toggleW = tr.width + 8;
              }
            }
            const switchW = (parseFloat(getComputedStyle(btn).fontSize) || 1.2) * 30;
            const needed = pad + contentW + 8 + switchW + 4 + toggleW + 2;
            const fits = rowRect.width >= needed && rowRect.height >= 24 && brand.getBoundingClientRect().width > 8;
            if (!fits) btn.style.display = 'none';
          } catch { /* 布局暂时不可量时保持现状 */ }
        }
        window.__dshHeaderSwitchResizeHandler = ensureInRow;
        window.addEventListener('resize', ensureInRow, { passive: true });
        const side = document.querySelector(SIDEBAR_SEL);
        if (side !== null && typeof ResizeObserver === 'function') {
          const ro = new ResizeObserver(() => ensureInRow());
          ro.observe(side);
          window.__dshHeaderSwitchResize = ro;
        }
        ensureInRow();
        requestAnimationFrame(() => { ensureInRow(); });
        window.__dshHeaderSwitchTimer = window.setInterval(ensureInRow, 500);
      } catch (e) {
        console.error('[dsh-guangying-ui] header theme switch failed:', e);
      }
    }
    // 输入框：有内容时撤掉玻璃底，空着时保留（2026-11-16 用户要求）
    function composerFilled() {
      const seat = document.querySelector('[data-composer-seat]');
      const scope = seat !== null ? seat : document;
      const ed = scope.querySelector('[contenteditable="true"]') || scope.querySelector('textarea');
      if (ed === null) return false;
      // 光标在里面闪（获得焦点）就算在用：此时板子必须是不透明玻璃。
      const act = document.activeElement;
      if (act !== null && act !== document.body && (ed === act || ed.contains(act))) return true;
      const text = ed.tagName === 'TEXTAREA' ? ed.value : ed.innerText;
      return String(text || '').replace(/[\u200b\s]/g, '').length > 0;
    }

    function installComposerGlass() {
      try {
        const old = document.getElementById('dsh-composer-css');
        if (old !== null) old.remove();
        const style = document.createElement('style');
        style.id = 'dsh-composer-css';
        const NOISE = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.05'/></svg>\")";
        // 有内容时：不透明玻璃 —— 底色 100% 实心，玻璃感靠"斜掠高光 + 内斜边 + 霜面颗粒"给，
        // 不靠透明。颗粒是内联 SVG 噪声，静态不耗 GPU。
        style.textContent = [
          // 有字态：不透明玻璃。只动 background-color / border-color / box-shadow ——
          // 这三样都能参与 transition；背景渐变两份共用，切换时不会闪一下。
          'html[data-dsh-light].dsh-composer-filled [class*="GRgSLq_card"],',
          'html[data-dsh-light] [class*="GRgSLq_card"]:focus-within {',
          '  background-color: #fcfdff !important;',
          '  border-color: rgba(120, 140, 178, 0.20) !important;',
          '  box-shadow:',
          '    inset 0 1px 0 rgba(255, 255, 255, 1),',
          '    inset 0 -1px 0 rgba(146, 166, 200, 0.14),',
          '    inset 0 0 0 1px rgba(255, 255, 255, 0.55),',
          '    0 2px 6px rgba(24, 39, 75, 0.06),',
          '    0 12px 28px -10px rgba(24, 39, 75, 0.20) !important;',
          '}',
          'html[data-dsh-dark].dsh-composer-filled [class*="GRgSLq_card"],',
          'html[data-dsh-dark] [class*="GRgSLq_card"]:focus-within {',
          '  background-color: #171e2c !important;',
          '  border-color: rgba(255, 255, 255, 0.10) !important;',
          '  box-shadow:',
          '    inset 0 1px 0 rgba(255, 255, 255, 0.10),',
          '    inset 0 -1px 0 rgba(0, 0, 0, 0.35),',
          '    0 2px 8px rgba(0, 0, 0, 0.30),',
          '    0 14px 32px -12px rgba(0, 0, 0, 0.62) !important;',
          '}',
        ].join('\n');
        document.head.appendChild(style);

        const cardOf = () => {
          const seat = document.querySelector('[data-composer-seat]');
          return seat === null ? null : seat.querySelector('[class*="GRgSLq_card"]');
        };
        // 输入板高度是 auto（React 按内容算），CSS 过渡管不到 auto → 高度变化要用 WAAPI
        // 从"上一帧量到的高度"补一段动画，看起来就是长出来/收回去，而不是一下跳过去。
        // 高度交给 CSS transition（配 interpolate-size 能过渡 auto）。
        // 不能再用 WAAPI 补一段：两边同时动 height 会打架，
        // sync() 在 input/keyup/800ms 轮询里重复触发，就是换行时那下“回弹”。
        const sync = () => {
          document.documentElement.classList.toggle('dsh-composer-filled', composerFilled());
        };
        if (typeof window.__dshComposerSync === 'function') {
          document.removeEventListener('input', window.__dshComposerSync, true);
          document.removeEventListener('keyup', window.__dshComposerSync, true);
          document.removeEventListener('compositionend', window.__dshComposerSync, true);
          document.removeEventListener('focusin', window.__dshComposerSync, true);
          document.removeEventListener('focusout', window.__dshComposerSync, true);
        }
        if (window.__dshComposerTimer) { clearInterval(window.__dshComposerTimer); window.__dshComposerTimer = null; }
        window.__dshComposerSync = sync;
        document.addEventListener('input', sync, true);
        document.addEventListener('keyup', sync, true);
        document.addEventListener('compositionend', sync, true);
        document.addEventListener('focusin', sync, true);
        document.addEventListener('focusout', sync, true);
        window.__dshComposerTimer = setInterval(sync, 800);
        sync();
      } catch { /* 纯装饰：拿不到就算了 */ }
    }


    // 旧版自绘转场（浮层/水幕/冻结帧）已全部停用，这里只做一次清场，
    // 把之前注入的浮层 DOM、<style>、document 上的 capture 监听和定时器收干净，
    // 之后会话切换完全走 DSH 原生行为。
    function cleanupSessionTransition() {
      try {
        const ob = window.__dshTxObserver;
        if (ob !== null && ob !== undefined) ob.disconnect();
        window.__dshTxObserver = null;
      } catch (e) {}
      try {
        if (window.__dshSelTimer) { clearInterval(window.__dshSelTimer); window.__dshSelTimer = null; }
      } catch (e) {}
      try {
        const old = window.__dshSessionTx;
        if (typeof old === "function") document.removeEventListener("click", old, true);
        window.__dshSessionTx = null;
        const flowOld = window.__dshFlowTx;
        if (typeof flowOld === "function") document.removeEventListener("click", flowOld, true);
        window.__dshFlowTx = null;
      } catch (e) {}
      ["dsh-tx-veil", "dsh-tx-sheen", "dsh-tx-band", "dsh-tx-css"].forEach((id) => {
        const el = document.getElementById(id);
        if (el !== null) { try { el.remove(); } catch (e) {} }
      });
      try { window.__dshTx = null; } catch (e) {}
      try { window.__dshFlowDebug = null; } catch (e) {}
      // 冻结帧方案留下的克隆浮层与它的样式表
      ["dsh-flow-freeze", "dsh-flow-css"].forEach((id) => {
        const el = document.getElementById(id);
        if (el !== null) { try { el.remove(); } catch (e) {} }
      });
    }

    // ---------------------------------------------------------------------
    // 会话列表：液态玻璃行（借鉴导航栏那套：圆角胶囊 + 内高光 + 柔和外投影）
    // 只作用于 [class*="sessionRow"]，不碰容器和滚动区。
    // ---------------------------------------------------------------------
    function installSessionGlass() {
      const oldStyle = document.getElementById('dsh-rowglass-css');
      if (oldStyle !== null) oldStyle.remove();
      const st = document.createElement('style');
      st.id = 'dsh-rowglass-css';
      const SIDE = 'html[data-dsh-light] [class*="sidebarCol"] ';
      const SIDED = 'html[data-dsh-dark] [class*="sidebarCol"] ';
      st.textContent = [
        /* 与会话列表完全同源：默认透明，悬停一层薄玻璃，选中一片厚玻璃 */
        "html [class*=\"sessionRow\"], html [class*=\"sidebarCol\"] [class*=\"panelEntry\"], html [class*=\"sidebarCol\"] [class*=\"projectRow\"], html [class*=\"sidebarCol\"] [class*=\"moreAnchor\"] {",
        "  border-radius: 12px !important;",
        "  transition: background-color 200ms cubic-bezier(.22,.61,.36,1), box-shadow 200ms cubic-bezier(.22,.61,.36,1) !important;",
        "}",
        /* 浅色：悬停 = 一层薄玻璃 */
        "html[data-dsh-light] [class*=\"sessionRow\"]:hover,",
        SIDE + "[class*=\"panelEntry\"]:hover,",
        SIDE + "[class*=\"projectRow\"]:hover,",
        SIDE + "[class*=\"moreAnchor\"]:hover {",
        "  background-color: rgba(255,255,255,.52) !important;",
        "  box-shadow: inset 0 1px 0 rgba(255,255,255,.92), inset 0 -1px 0 rgba(122,152,192,.14), 0 2px 10px rgba(23,42,72,.07) !important;",
        "}",
        /* 浅色：选中 = 更厚的玻璃片 */
        "html[data-dsh-light] [class*=\"sessionRow\"][class*=\"selected\"],",
        SIDE + "[class*=\"panelEntryActive\"] {",
        "  background-color: rgba(255,255,255,.74) !important;",
        "  box-shadow: inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.62), 0 3px 12px rgba(23,42,72,.09) !important;",
        "}",
        /* 新会话按钮：它本身就是主按钮，常驻一片玻璃 */
        SIDE + "[class*=\"newSessionRow\"] {",
        "  background-color: rgba(255,255,255,.62) !important;",
        "  box-shadow: inset 0 1px 0 rgba(255,255,255,.96), inset 0 -1px 0 rgba(255,255,255,.42), inset 0 0 0 1px rgba(255,255,255,.58), 0 2px 10px rgba(23,42,72,.06) !important;",
        "}",
        SIDE + "[class*=\"newSessionRow\"]:hover {",
        "  background-color: rgba(255,255,255,.78) !important;",
        "  box-shadow: inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(255,255,255,.55), inset 0 0 0 1px rgba(255,255,255,.7), 0 4px 14px rgba(23,42,72,.09) !important;",
        "}",
        /* 深色：同构，冷色调 */
        "html[data-dsh-dark] [class*=\"sessionRow\"]:hover,",
        SIDED + "[class*=\"panelEntry\"]:hover,",
        SIDED + "[class*=\"projectRow\"]:hover,",
        SIDED + "[class*=\"moreAnchor\"]:hover {",
        "  background-color: rgba(150,190,240,.14) !important;",
        "  box-shadow: inset 0 1px 0 rgba(190,220,255,.18), inset 0 -1px 0 rgba(0,0,0,.28), 0 2px 10px rgba(0,0,0,.30) !important;",
        "}",
        "html[data-dsh-dark] [class*=\"sessionRow\"][class*=\"selected\"],",
        SIDED + "[class*=\"panelEntryActive\"] {",
        "  background-color: rgba(150,190,240,.24) !important;",
        "  box-shadow: inset 0 1px 0 rgba(200,226,255,.26), inset 0 -1px 0 rgba(0,0,0,.32), inset 0 0 0 1px rgba(150,190,240,.20), 0 3px 12px rgba(0,0,0,.36) !important;",
        "}",
        SIDED + "[class*=\"newSessionRow\"] {",
        "  background-color: rgba(150,190,240,.12) !important;",
        "  box-shadow: inset 0 1px 0 rgba(200,226,255,.20), inset 0 -1px 0 rgba(0,0,0,.30), inset 0 0 0 1px rgba(150,190,240,.16), 0 2px 10px rgba(0,0,0,.28) !important;",
        "}",
        SIDED + "[class*=\"newSessionRow\"]:hover {",
        "  background-color: rgba(150,190,240,.22) !important;",
        "  box-shadow: inset 0 1px 0 rgba(210,232,255,.28), inset 0 -1px 0 rgba(0,0,0,.32), inset 0 0 0 1px rgba(150,190,240,.24), 0 4px 14px rgba(0,0,0,.34) !important;",
        "}",
        "@media (prefers-reduced-motion: reduce) { html [class*=\"sessionRow\"], html [class*=\"sidebarCol\"] [class*=\"panelEntry\"], html [class*=\"sidebarCol\"] [class*=\"projectRow\"], html [class*=\"sidebarCol\"] [class*=\"moreAnchor\"], html [class*=\"sidebarCol\"] [class*=\"newSessionRow\"] { transition: none !important; } }",
      ].join("\n");
      document.head.appendChild(st);
    }


    // ---------------------------------------------------------------------
    // 首页 Hero：无 logo，每次打开新会话随机抽一条情话（不轮换、无定时器）
    //   · 不改 React 节点：.titleGroup::before 画情话、::after 画配对颜文字、
    //     .headline::after 画法语/俄语的中文小字译文。
    //   · 用 titleGroup 挂载时的入场动画的 animationstart 事件感知「新会话打开了」，
    //     空闲时零定时器；入场只是一次性 0.68s 淡入上浮，结束后文字完全静止，不再呼吸/漂浮。
    //   · 字面反光：titleGroup 用 mask-clip:text 裁成字形，JS 追加的子元素 i.dsh-hero-shine
    //     只做 translateX；不重绘文字。只在刚打开新会话时扫一次（约 1.15s），之后不再闪。
    //   · 点击「新会话」/ Ctrl+N 时先抽好并跳过随后的挂载事件，避免闪旧句子。
    //   · 窗口隐藏/最小化时若片头还在播则暂停；系统减少动态时只保留 1ms 不可见感知动画。
    // ---------------------------------------------------------------------
    function applyHeroEntry(entry) {
      const root = document.documentElement;
      root.style.setProperty('--dsh-hero-text', JSON.stringify(entry.text));
      root.style.setProperty('--dsh-hero-kaomoji', JSON.stringify(entry.kao));
      root.style.setProperty('--dsh-hero-font', entry.font);
      root.style.setProperty('--dsh-hero-size', entry.size + 'px');
      root.style.setProperty('--dsh-hero-style', entry.style || 'normal');
      root.style.setProperty('--dsh-hero-ls', entry.ls || '0.02em');
      root.style.setProperty('--dsh-hero-kao-size', entry.kaoSize + 'px');
      if (entry.trans) {
        root.style.setProperty('--dsh-hero-trans', JSON.stringify(entry.trans));
        root.setAttribute('data-dsh-hero-trans', '1');
      } else {
        root.style.removeProperty('--dsh-hero-trans');
        root.removeAttribute('data-dsh-hero-trans');
      }
      window.__dshHeroEntry = entry;
    }

    function installHeroLove() {
      try {
        // 热重载 / 旧版本清理：停掉旧定时器、旧监听、旧感知器
        if (window.__dshHeroLoveTimer) { clearTimeout(window.__dshHeroLoveTimer); clearInterval(window.__dshHeroLoveTimer); window.__dshHeroLoveTimer = null; }
        if (window.__dshHeroLoveAwake) { document.removeEventListener('animationstart', window.__dshHeroLoveAwake, true); window.__dshHeroLoveAwake = null; }
        if (window.__dshHeroLoveClick) { document.removeEventListener('click', window.__dshHeroLoveClick, true); window.__dshHeroLoveClick = null; }
        if (window.__dshHeroLoveKey) { document.removeEventListener('keydown', window.__dshHeroLoveKey, true); window.__dshHeroLoveKey = null; }
        if (window.__dshHeroVisibility) { document.removeEventListener('visibilitychange', window.__dshHeroVisibility, true); window.__dshHeroVisibility = null; }
        // 清掉早期调试版本可能留下的心跳/角标（正常路径下是空操作）
        if (window.__dshHeroDebugHb) { clearInterval(window.__dshHeroDebugHb); window.__dshHeroDebugHb = null; }
        const oldDbg = document.getElementById('dsh-hero-love-debug');
        if (oldDbg !== null) oldDbg.remove();
        const old = document.getElementById('dsh-hero-love-css');
        if (old !== null) old.remove();

        const style = document.createElement('style');
        style.id = 'dsh-hero-love-css';
        style.textContent = ["/* ===== 首页 Hero：无 logo + 每次新会话随机一条 + 逐句字体（2026-12-27） ===== */","/* 隐藏标志位：不管是旧版插槽残留的 <img>，还是应用回退的墨色小鱼，都藏掉 */","[class*=\"_headline\"] [class*=\"_fishHitbox\"] { display: none !important; }","/* 仅用于让 JS 感知新会话挂载的一次性不可见动画（减少动态偏好时也保留它） */","@keyframes dsh-hero-love-awake { from { opacity: .999; } to { opacity: 1; } }","/* 入场：0.68s 从下方 10px 淡入，轻微回弹后落定（一次性） */","@keyframes dsh-hero-love-enter {","  0% { opacity: 0; transform: translateY(10px); }","  60% { opacity: 1; transform: translateY(-1px); }","  100% { opacity: 1; transform: translateY(0); }","}","/* 片头反光：只做一次 translateX（合成器），扫过就停；后续不再闪 */","@keyframes dsh-hero-love-shine {","  0% { transform: translateX(-165%); }","  100% { transform: translateX(260%); }","}","}","html[data-dsh-light] { --dsh-hero-shine: rgba(255, 255, 255, .95); }","html[data-dsh-dark] { --dsh-hero-shine: rgba(140, 205, 255, .80); }","/* 标题整块纵向：情话一行 → 颜文字单独一行居中 → 中文小字译文；整个 Hero 行高 1.5 倍 */","[class*=\"_headline\"]:has(> [class*=\"_titleGroup\"]) {","  flex-direction: column !important;","  flex-wrap: nowrap !important;","  align-items: center !important;","  justify-content: center !important;","  row-gap: 2px !important;","  column-gap: 0 !important;","}","/* 标题组：情话与颜文字上下两行、各自居中；mask-clip:text 把整层裁成字形，","   子元素 .dsh-hero-shine 的片头反光只在笔画里显现，只做一次 translateX，不逐帧重绘。 */","[class*=\"_titleGroup\"] {","  position: relative !important;","  display: flex !important;","  flex-direction: column !important;","  flex-wrap: nowrap !important;","  align-items: center !important;","  justify-content: center !important;","  column-gap: 0 !important;","  row-gap: 0 !important;","  max-width: 100% !important;","  min-width: 0 !important;","  line-height: 1.5 !important;","  -webkit-mask-image: linear-gradient(#000, #000) !important;","  -webkit-mask-clip: text !important;","  mask-clip: text !important;","  animation: dsh-hero-love-enter .68s cubic-bezier(.22,.61,.36,1) 1 both !important;","}","/* 隐藏应用自己的标题文字与预览版徽章 */","[class*=\"_titleGroup\"] > span { display: none !important; }","/* 情话正文：字体、字号、字距都随条目切换 */","[class*=\"_titleGroup\"]::before {","  content: var(--dsh-hero-text, \"我爱你，我跟你好\");","  font-family: var(--dsh-hero-font, \"华文楷体\", \"KaiTi\", \"Microsoft YaHei\", sans-serif);","  font-size: var(--dsh-hero-size, 30px);","  font-style: var(--dsh-hero-style, normal);","  font-weight: 400 !important;","  letter-spacing: var(--dsh-hero-ls, 0.02em);","  line-height: 1.5;","  color: var(--dsw-alias-label-primary);","  white-space: normal;","  overflow-wrap: break-word;","  word-break: normal;","  text-wrap: balance;","  text-align: center;","  max-width: 100%;","  min-width: 0;","  flex: 0 1 auto;","}","/* 配对颜文字：单独用符号字体，稍小一档，位置居中 */","[class*=\"_titleGroup\"]::after {","  content: var(--dsh-hero-kaomoji, \"(◍•ᴗ•◍)❤\");","  flex: none;","  display: inline-block;","  align-self: center;","  font-family: \"Segoe UI Symbol\", \"Segoe UI\", \"Microsoft YaHei\", sans-serif;","  font-size: var(--dsh-hero-kao-size, 21px);","  font-style: normal;","  font-weight: 400 !important;","  letter-spacing: 0;","  line-height: 1.5;","  color: var(--dsw-alias-label-primary);","  white-space: nowrap;","}","/* 片头反光带：绝对定位在 titleGroup 内，随父级 mask-clip:text 只在字形里发光；只播一次 */","[class*=\"_titleGroup\"] > i.dsh-hero-shine {","  position: absolute !important;","  left: 0 !important;","  top: 0 !important;","  bottom: 0 !important;","  width: 64% !important;","  pointer-events: none !important;","  user-select: none !important;","  background-image: linear-gradient(100deg, transparent 0%, transparent 28%, var(--dsh-hero-shine, rgba(255, 255, 255, .95)) 50%, transparent 72%, transparent 100%) !important;","  transform: translateX(-165%);","  animation: dsh-hero-love-shine 1.15s cubic-bezier(.33, 0, .2, 1) .10s 1 both !important;","}","/* 法语 / 俄语原文下方的中文小字译文；无译文时隐藏 */","[class*=\"_headline\"]:has(> [class*=\"_titleGroup\"])::after {","  content: var(--dsh-hero-trans, \"\");","  display: none;","  font-family: \"Microsoft YaHei UI\", \"Microsoft YaHei\", \"PingFang SC\", \"Noto Sans SC\", sans-serif;","  font-size: 13px;","  font-style: normal;","  font-weight: 400 !important;","  letter-spacing: 0.1em;","  line-height: 1.5;","  color: var(--dsw-alias-label-primary);","  opacity: 0.66;","  text-align: center;","  white-space: normal;","  overflow-wrap: break-word;","  max-width: 100%;","  margin-top: 2px;","}","html[data-dsh-hero-trans=\"1\"] [class*=\"_headline\"]:has(> [class*=\"_titleGroup\"])::after { display: block; }","/* 最小化/隐藏时若片头动画还在跑就暂停它，后台不耗帧；回到前台继续 */","html.dsh-hero-paused [class*=\"_titleGroup\"], html.dsh-hero-paused [class*=\"_titleGroup\"] > i.dsh-hero-shine { animation-play-state: paused !important; }","@media (max-width: 560px) {","  [class*=\"_titleGroup\"] { row-gap: 0 !important; }","}","/* 系统要求减少动态：只留下 1ms 不可见的感知动画，入场/片头反光全部关掉 */","@media (prefers-reduced-motion: reduce) {","  [class*=\"_titleGroup\"] { animation: dsh-hero-love-awake 1ms linear 1 both !important; }","  [class*=\"_titleGroup\"] > i.dsh-hero-shine { display: none !important; }","}"].join('\n');
        document.head.appendChild(style);

        const root = document.documentElement;
        root.style.removeProperty('--dsh-hero-kaomoji');
        root.style.removeProperty('--dsh-hero-trans');

        let lastEntry = null;
        let skipNextAwake = false;

        function ensureShine() {
          try {
            const tg = document.querySelector('[class*="_titleGroup"]');
            if (tg === null) return;
            if (tg.querySelector(':scope > i.dsh-hero-shine') !== null) return;
            const shine = document.createElement('i');
            shine.className = 'dsh-hero-shine';
            shine.setAttribute('aria-hidden', 'true');
            tg.appendChild(shine);
          } catch { /* 纯装饰：加不上光带就算了 */ }
        }

        function showRandom() {
          const pool = lastEntry === null ? HERO_LINES : HERO_LINES.filter((item) => item !== lastEntry);
          const entry = pool[Math.floor(Math.random() * pool.length)] || HERO_LINES[0];
          lastEntry = entry;
          applyHeroEntry(entry);
          // 新会话刚打开 / 重新打开：重置输入卡片的收小态（由 installHeroIdle 定义）
          if (typeof window.__dshHeroIdleReset === 'function') {
            try { window.__dshHeroIdleReset(); } catch { /* 纯装饰 */ }
          }
          return entry;
        }

        // 「新会话」按钮 / Ctrl+N：点击当下先抽好，并让随后的 titleGroup 挂载事件不再重抽
        function prepareOpen() {
          showRandom();
          skipNextAwake = true;
        }
        function onOpenClick(e) {
          try {
            const t = e.target;
            if (!(t instanceof Element)) return;
            const btn = t.closest('button, [role="button"]');
            if (btn === null) return;
            const label = (btn.getAttribute('aria-label') || '') + ' ' + (btn.textContent || '');
            if (/新会话|新建会话|new\s*(session|chat)/i.test(label)) prepareOpen();
          } catch { /* 纯装饰：判断失败就不抢跑 */ }
        }
        function onOpenKey(e) {
          if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'n' || e.key === 'N')) prepareOpen();
        }
        function onHeroAwake(e) {
          if (e.animationName !== 'dsh-hero-love-enter' && e.animationName !== 'dsh-hero-love-awake') return;
          ensureShine();
          if (skipNextAwake) { skipNextAwake = false; return; }
          showRandom();
        }
        // 最小化/隐藏时若片头入场/反光还在播则暂停，不在后台空转；回到前台继续
        function syncHeroPause() {
          root.classList.toggle('dsh-hero-paused', document.hidden === true);
        }
        document.addEventListener('click', onOpenClick, true);
        document.addEventListener('keydown', onOpenKey, true);
        document.addEventListener('animationstart', onHeroAwake, true);
        document.addEventListener('visibilitychange', syncHeroPause, true);
        window.__dshHeroLoveClick = onOpenClick;
        window.__dshHeroLoveKey = onOpenKey;
        window.__dshHeroLoveAwake = onHeroAwake;
        window.__dshHeroVisibility = syncHeroPause;
        syncHeroPause();

        // 首次备好一条随机；启动就是新会话时直接显示它，第一次打开新会话也会消费它
        showRandom();
        skipNextAwake = true;
        ensureShine();
        // 供调试 / 自动化验证：只读查看该条与全部条目
        window.__dshHeroLines = HERO_LINES;
      } catch (e) {
        // 纯装饰：失败就保持原生外观
        console.error('[dsh-guangying-ui] hero love failed:', e);
      }
    }

    // ---------------------------------------------------------------------
    // 新会话首页的输入卡片：刚入场（未点击、未打字）时缩到 80%、透明度 60%、隐藏底部控件行，
    // 点击卡片 / Tab 聚焦 / 打字后立即恢复原大小；只在空白 Hero 阶段生效，聊天页不受影响。
    // ---------------------------------------------------------------------
    function installHeroIdle() {
      try {
        const oldStyle = document.getElementById('dsh-hero-idle-css');
        if (oldStyle !== null) oldStyle.remove();
        if (typeof window.__dshHeroIdleCleanup === 'function') { try { window.__dshHeroIdleCleanup(); } catch { /* 忽略 */ } }
        const style = document.createElement('style');
        style.id = 'dsh-hero-idle-css';
        style.textContent = ["/* ===== 新会话首页：输入卡片未交互时收小淡出；点击/聚焦/打字即恢复 ===== */","html [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card] {","  transition: transform .46s cubic-bezier(.22,.61,.36,1), opacity .32s ease, background-color .28s ease, box-shadow .28s ease, border-color .28s ease !important;","}","html [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card] > [class*=\"GRgSLq_row\"] {","  transition: opacity .26s ease .06s, transform .32s cubic-bezier(.22,.61,.36,1) .04s !important;","}","html.dsh-hero-idle [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card] {","  transform: scale(.8);","  transform-origin: 50% 0%;","  opacity: .6;","}","html.dsh-hero-idle [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card] > [class*=\"GRgSLq_row\"] {","  opacity: 0;","  transform: translateY(4px);","  pointer-events: none;","  transition: opacity .16s ease, transform .2s ease !important;","}","@media (prefers-reduced-motion: reduce) {","  html [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card], html [data-conversation-content][data-content-phase=\"hero\"] [data-composer-card] > [class*=\"GRgSLq_row\"] { transition: none !important; }","}"].join('\n');
        document.head.appendChild(style);
        const root = document.documentElement;
        let lastTabAt = 0;
        const inCard = (t) => t instanceof Element && t.closest('[data-composer-card]') !== null;
        const wake = () => root.classList.remove('dsh-hero-idle');
        const onPointerDown = (e) => { if (inCard(e.target)) wake(); };
        const onKeyDown = (e) => { if (e.key === 'Tab') lastTabAt = performance.now(); if (inCard(e.target)) wake(); };
        const onFocusIn = (e) => { if (inCard(e.target) && performance.now() - lastTabAt < 600) wake(); };
        const onInput = (e) => { if (inCard(e.target)) wake(); };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        document.addEventListener('focusin', onFocusIn, true);
        document.addEventListener('input', onInput, true);
        document.addEventListener('beforeinput', onInput, true);
        window.__dshHeroIdleCleanup = () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown, true);
          document.removeEventListener('focusin', onFocusIn, true);
          document.removeEventListener('input', onInput, true);
          document.removeEventListener('beforeinput', onInput, true);
        };
        // 进入/重开新会话时调用：只有输入框真的为空才收起，已有草稿就保持正常大小
        window.__dshHeroIdleReset = () => {
          try {
            const card = document.querySelector('[data-conversation-content][data-content-phase="hero"] [data-composer-card]');
            const ed = card === null ? null : (card.querySelector('[contenteditable="true"]') || card.querySelector('textarea'));
            const text = ed === null ? '' : (ed.tagName === 'TEXTAREA' ? ed.value : ed.innerText);
            if (String(text || '').replace(/[\s\u200b]/g, '').length === 0) root.classList.add('dsh-hero-idle');
            else root.classList.remove('dsh-hero-idle');
          } catch { root.classList.add('dsh-hero-idle'); }
        };
        window.__dshHeroIdleReset();
      } catch (e) {
        console.error('[dsh-guangying-ui] hero idle failed:', e);
      }
    }
    return {
      inject: [],
      apply(ctx) {
        window.__dshGlassCtx = ctx;
        fixProbeTitle();
      installSurface();
        installQuietMode();
        installThemeToggle();
        installHeaderThemeSwitch();
        installComposerGlass();
        installSessionGlass();
        installHeroLove();
        installHeroIdle();
        // 旧版自绘转场与调试探针的残留（浮层、样式表、capture 监听、定时器）
        // 统一在 cleanupSessionTransition 里收干净，保证热重载后不叠加。
        cleanupSessionTransition();
      },
    };
  },
});
