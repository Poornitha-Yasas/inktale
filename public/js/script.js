/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 */

'use strict';

/**
 * Top app bar scroll behavior
 */
const $topAppBar = document.querySelector('[data-top-app-bar]');
let lastScrollPos = 0;

if ($topAppBar) {
  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    $topAppBar.classList[currentY > 32 ? 'add' : 'remove']('active');
    $topAppBar.classList[currentY > lastScrollPos && currentY > 120 ? 'add' : 'remove']('hide');
    lastScrollPos = currentY;
  }, { passive: true });
}

/**
 * Light / dark theme toggle persisted in localStorage
 */
const $themeToggleBtns = document.querySelectorAll('[data-theme-toggle]');

const getPreferredTheme = () => {
  const current = document.documentElement.getAttribute('data-theme');
  if (current === 'dark' || current === 'light') return current;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('inktale-theme', theme);
  } catch (_) {}
};

$themeToggleBtns.forEach(($btn) => {
  $btn.addEventListener('click', () => {
    const nextTheme = getPreferredTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
});

/**
 * Toggle dropdown menu & close on outside click
 */
const $menuWrappers = document.querySelectorAll('[data-menu-wrapper]');

$menuWrappers?.forEach(($menuWrapper) => {
  const $menuToggler = $menuWrapper.querySelector('[data-menu-toggler]');
  const $menu = $menuWrapper.querySelector('[data-menu]');

  $menuToggler?.addEventListener('click', (event) => {
    event.stopPropagation();
    $menu?.classList.toggle('active');
  });

  document.addEventListener('click', (event) => {
    if (!$menuWrapper.contains(event.target)) {
      $menu?.classList.remove('active');
    }
  });
});

/**
 * Backward button functionality in blog create page
 */
const $backBtn = document.querySelector('[data-back-btn]');
$backBtn?.addEventListener('click', () => {
  window.history.back();
});

/**
 * Auto height textarea in blog create / edit forms
 */
const $autoHeightTextarea = document.querySelector('[data-textarea-auto-height]');

const textareaAutoHeight = function () {
  this.style.height = 'auto';
  this.style.height = `${this.scrollHeight}px`;
};

$autoHeightTextarea?.addEventListener('input', textareaAutoHeight);
if ($autoHeightTextarea) {
  textareaAutoHeight.call($autoHeightTextarea);
}
