// アクセス集計（GoatCounter、Cookie不使用）
// 集計画面: https://res-miyamoto.goatcounter.com
// 計測をやめるときは、このファイルの中身を空にするだけでよい。
(function () {
  // 公開サイト以外（手元での確認など）では計測しない
  if (!/^(www\.)?res-miyamoto\.com$/.test(location.hostname)) return;

  // 1. ページの閲覧を記録
  var s = document.createElement('script');
  s.async = true;
  s.setAttribute('data-goatcounter', 'https://res-miyamoto.goatcounter.com/count');
  s.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(s);

  // 2. 外部リンクと動画ファイル（.mp4）へのクリックを記録
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    if (a.protocol !== 'http:' && a.protocol !== 'https:') return;
    if (a.hostname === location.hostname && !/\.mp4$/i.test(a.pathname)) return;
    var label = a.getAttribute('aria-label') || a.textContent || '';
    window.goatcounter.count({
      path: 'click-' + a.hostname + a.pathname,
      title: label.replace(/\s+/g, ' ').trim().slice(0, 80),
      event: true
    });
  }, true);
})();
