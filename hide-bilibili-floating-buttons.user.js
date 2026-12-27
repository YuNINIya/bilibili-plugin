// ==UserScript==
// @name         哔哩哔哩 隐藏稍后再看画中画按钮与右下角悬浮球
// @namespace    local.hide-bilibili-floating-buttons
// @version      1.1.0
// @description  移除播放器右上角的"稍后再看"画中画按钮、页面右下角的悬浮球（新版反馈 / 客服 / 三个点菜单等），以及右侧悬浮栏里的推广广告图标
// @author       you
// @match        *://www.bilibili.com/*
// @match        *://space.bilibili.com/*
// @match        *://t.bilibili.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
  'use strict';

  // 需要移除的元素选择器：
  // .watchlater-pip-button        -> 播放器"稍后再看"画中画入口按钮
  // .storage-box                  -> 右下角悬浮球容器（反馈 / 客服 / 三个点菜单）
  // .palette-button-wrap .btn-ad  -> 右侧悬浮栏里的推广广告位（例如"三国志·王道天下"游戏图标）
  // img[src*="3Z7n24aOuk.png"] -> 兜底：按图片文件名移除该广告图标，兼容 i0/i1 镜像与 @80w_80h 尺寸后缀
  const SELECTORS = [
    '[data-watchlater-pip-entry="true"]',
    '.watchlater-pip-button',
    '.storage-box',
    '.palette-button-wrap .btn-ad',
    'img[src*="3Z7n24aOuk.png"]',
  ];

  function removeMatched() {
    SELECTORS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.remove());
    });
  }

  // 页面加载时先清一次
  removeMatched();

  // 这些元素是 Vue 动态渲染插入的，用 MutationObserver 持续监听并移除
  const observer = new MutationObserver(() => removeMatched());
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
