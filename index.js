// dsh-guangying-ui —— 光影UI
//
// 纯前端外观插件。宿主侧不注册工具、不开路由、不提供服务，
// 只需要一个能被 profile 的 bundles 拉起来的插件实体。
// 全部工作都在渲染进程里（见 client.js）。

// @module dsh-guangying-ui

/** Cordis plugin name. */
export const name = 'guangying-ui';

/** 不依赖任何服务：纯外观。 */
export const inject = [];

/**
 * 外观由 client.js 在渲染进程里注入，宿主侧无需动作。
 */
export function apply() {
  // 有意留空。
}
