// ===============================================
// 現在のページに'active'を追加
// ===============================================
document.addEventListener("DOMContentLoaded", function () {
  // 現在のページのファイル名を取得
  const currentPage = window.location.pathname.split("/").slice(-1)[0] || "index.html";

  // ナビゲーションリンクを取得
  const navLinks = document.querySelectorAll(".header-nav-item a");

  navLinks.forEach(link => {
    // href からファイル名だけを抽出
    const linkPage = link.getAttribute("href").split("/").slice(-1)[0];

    if (linkPage === currentPage) {
      // CSS用クラス
      link.parentElement.classList.add("active");
       // アクセシビリティ対応
      link.setAttribute("aria-current", "page");
    }
  });
});

// document.addEventListener('DOMContentLoaded', () => {
//   const currentPath = window.location.pathname.replace(/\/$/, '') || '/';

//   document.querySelectorAll('.nav-item a').forEach(a => {
//     const linkPath = new URL(a.href, window.location.origin).pathname.replace(/\/$/, '') || '/';

//     if (linkPath === currentPath) {
//       a.parentElement.classList.add('active'); // または a.classList.add('active')
//       a.setAttribute('aria-current', 'page');  // アクセシビリティ向上
//     }
//   });
// });

// document.addEventListener('DOMContentLoaded', () => {
//   // 現在のページのパスを取得
//   let currentPath = window.location.pathname;

//   // / の場合は /index.html として扱う
//   if (currentPath === '/' || currentPath === '') {
//     currentPath = '/index.html';
//   }

//   document.querySelectorAll('.nav-item a').forEach(a => {
//     // a.href を絶対パスに変換
//     const linkPath = new URL(a.getAttribute('href'), window.location.origin).pathname;

//     // / の場合も /index.html として扱う
//     const normalizedLinkPath = (linkPath === '/' ? '/index.html' : linkPath);

//     if (normalizedLinkPath === currentPath) {
//       a.parentElement.classList.add('active');
//       a.setAttribute('aria-current', 'page'); // アクセシビリティ向上
//     }
//   });
// });
