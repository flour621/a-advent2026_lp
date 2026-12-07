/* ------------------------------
グローバルナビ（スマホ時のハンバーガーメニュー）
開閉は popover / popovertarget で行い、ここでは HTML 標準で対応できない処理のみ補う。
script は defer で読み込むため、実行時点で DOM は構築済み。
------------------------------ */
const globalNav = document.querySelector('.js-global-nav');

if (globalNav) {
  const closeNav = () => {
    if (globalNav.matches(':popover-open')) {
      globalNav.hidePopover();
    }
  };

  // メニュー内のページ内リンクを押したらメニューを閉じる
  globalNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeNav();
    }
  });

  // メニューを開いたまま PC 幅に広げた場合は閉じる
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) {
      closeNav();
    }
  });
}
