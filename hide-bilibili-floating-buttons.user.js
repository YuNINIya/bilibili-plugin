// ==UserScript==
// @name         哔哩哔哩 隐藏稍后再看画中画按钮与右下角悬浮球
// @namespace    local.hide-bilibili-floating-buttons
// @version      1.0.0
// @description  移除播放器右上角的"稍后再看"画中画按钮，以及页面右下角的悬浮球（新版反馈 / 客服 / 三个点菜单等）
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
  // .watchlater-pip-button  -> 播放器"稍后再看"画中画入口按钮
  // .storage-box            -> 右下角悬浮球容器（反馈 / 客服 / 三个点菜单）
  const SELECTORS = [
    '[data-watchlater-pip-entry="true"]',
    '.watchlater-pip-button',
    '.storage-box',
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
