// ===============================================
// Swiper インスタンス作成
// ===============================================
const mainVisualSwiper = new Swiper('.main-visual-swiper', {
  ///// 効果 /////
  effect: 'fade',

  ///// フェードモード /////
  fadeEffect: {
    crossFade: true,
  },

  ///// 無限ループ /////
  loop: true,

  ///// 無限ループさせる場合に複製するスライド数 /////
  loopAdditionalSlides: 1,

  ///// スライドアニメーションのスピード (ミリ秒) /////
  speed: 2000,

  ///// 自動再生 /////
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
    // waitForTransition: false,
  },

  ///// スライド切り替えのアニメーションはドラッグ操作が終了してから開始 /////
  followFinger: false,
});

// ===============================================
//
// ===============================================
function updateTitlePosition() {
  const img = document.querySelector('.main-visual-img');
  const title = document.querySelector('.main-visual-title');

  if (!img || !title) return;

  const imgRect = img.getBoundingClientRect();
  const imgTop = img.offsetTop;
  const displayedHeight = imgRect.height;

  // 画像の中央位置
  const topPosition = imgTop + displayedHeight / 2;

  // タイトルの高さを考慮
  const titleHeight = title.offsetHeight;
  title.style.top = `${topPosition - titleHeight / 2}px`;
}

// function updateTitlePosition() {
//   const img = document.querySelector('.main-visual-img');
//   const title = document.querySelector('.main-visual-title');

//   if (!img || !title) return;

//   const imgRect = img.getBoundingClientRect();
//   const mainVisualRect = img.parentElement.getBoundingClientRect();
  
//   // 画像の高さを取得
//   const imgHeight = img.offsetHeight;

//   // 画像の上端 + 半分の高さ = 縦中央
//   const topPosition = img.offsetTop + imgHeight / 2;

//   // タイトルの高さを考慮して調整
//   const titleHeight = title.offsetHeight;
//   title.style.top = `${topPosition - titleHeight / 2}px`;
// }

// ===============================================
// 初回実行
// ===============================================
updateTitlePosition();

// ===============================================
// ウィンドウリサイズ時に追従
// ===============================================
window.addEventListener('resize', updateTitlePosition);
