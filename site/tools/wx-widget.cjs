/* 全站悬浮客服组件（右下角微信按钮 + 添加客服卡片）：供 build-features.cjs 与 inject-wx-widget.cjs 共用 */
const fs = require('fs');
const path = require('path');
const QR = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, '..', 'assets', 'wechat-qr-small.jpg')).toString('base64');

const CSS = `
  /* ===== 悬浮客服（右下角） ===== */
  .wxw { position: fixed; right: 22px; bottom: 22px; z-index: 150; display: flex; flex-direction: column; align-items: flex-end; gap: 14px; pointer-events: none; }
  .wxw > * { pointer-events: auto; }
  .wxw-card { position: relative; width: 292px; background: #fff; border-radius: 18px; padding: 26px 22px 20px; text-align: center; box-shadow: 0 26px 70px rgba(2, 6, 23, .28); border: 1px solid #eef2f7; opacity: 0; transform: translateY(14px) scale(.94); transform-origin: bottom right; transition: opacity .2s ease, transform .2s ease, visibility .2s; visibility: hidden; }
  .wxw.open .wxw-card { opacity: 1; transform: none; visibility: visible; }
  .wxw-card::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 4px; border-radius: 18px 18px 0 0; background: linear-gradient(90deg, #22c55e 0%, #2563eb 55%, #7c3aed 100%); }
  .wxw-close { position: absolute; top: 10px; right: 10px; width: 28px; height: 28px; border-radius: 50%; border: 0; background: #f1f5f9; color: #64748b; cursor: pointer; font-size: 13px; line-height: 1; display: grid; place-items: center; }
  .wxw-close:hover { background: #e2e8f0; color: #0f172a; }
  .wxw-card h4 { margin: 6px 0 4px; font-size: 18px; color: #0f172a; letter-spacing: .01em; }
  .wxw-sub { margin: 0 0 14px; font-size: 12.5px; color: #94a3b8; }
  .wxw-qr { width: 196px; margin: 0 auto; padding: 10px; border: 1px solid #e2e8f0; border-radius: 16px; background: #fff; box-shadow: 0 14px 34px rgba(15, 23, 42, .10); }
  .wxw-qr img { width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: contain; border-radius: 8px; display: block; }
  .wxw-note { margin: 12px 0 14px; font-size: 12px; color: #64748b; line-height: 1.7; }
  .wxw-note b { color: #0f172a; }
  .wxw-btn { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; padding: 11px 14px; border-radius: 10px; background: linear-gradient(135deg, #2563eb, #4f46e5); color: #fff; font-size: 14px; font-weight: 700; box-shadow: 0 10px 24px rgba(37, 99, 235, .32); transition: .18s; }
  .wxw-btn:hover { transform: translateY(-1px); box-shadow: 0 14px 30px rgba(37, 99, 235, .42); color: #fff; }
  .wxw-fab { position: relative; width: 58px; height: 58px; border-radius: 50%; border: 2px solid #86efac; cursor: pointer; background: #fff; box-shadow: 0 12px 30px rgba(22, 163, 74, .32), 0 0 0 6px rgba(34, 197, 94, .10); display: grid; place-items: center; transition: transform .22s, box-shadow .22s; padding: 0; }
  .wxw-fab:hover { transform: scale(1.08); box-shadow: 0 16px 36px rgba(22, 163, 74, .42), 0 0 0 8px rgba(34, 197, 94, .14); }
  .wxw-fab:active { transform: scale(.96); }
  .wxw-fab svg { width: 32px; height: 32px; display: block; }
  .wxw-fab::before { content: ""; position: absolute; inset: -8px; border-radius: 50%; border: 2px solid rgba(34, 197, 94, .5); animation: wxwPulse 2.4s ease-out infinite; pointer-events: none; }
  .wxw-fab::after { content: ""; position: absolute; inset: -8px; border-radius: 50%; border: 2px solid rgba(37, 99, 235, .38); animation: wxwPulse 2.4s ease-out 1.2s infinite; pointer-events: none; }
  .wxw.open .wxw-fab::before, .wxw.open .wxw-fab::after { animation: none; opacity: 0; }
  @keyframes wxwPulse { 0% { transform: scale(.86); opacity: .85; } 70% { transform: scale(1.32); opacity: 0; } 100% { transform: scale(1.32); opacity: 0; } }
  @media (max-width: 560px) {
    .wxw { right: 14px; bottom: 16px; }
    .wxw-fab { width: 52px; height: 52px; }
    .wxw-fab svg { width: 28px; height: 28px; }
    .wxw-card { width: 270px; padding: 24px 18px 18px; }
    .wxw-qr { width: 170px; }
  }
`;

const HTML = `<div class="wxw" id="wxWidget">
  <div class="wxw-card" id="wxwCard" role="dialog" aria-label="添加客服微信">
    <button type="button" class="wxw-close" id="wxwClose" aria-label="关闭">✕</button>
    <h4>添加客服 · 马上开通</h4>
    <p class="wxw-sub">获取 Windows 版、卡密、一对一指导</p>
    <div class="wxw-qr"><img src="${QR}" alt="云雀客服微信二维码"></div>
    <div class="wxw-note">扫码或长按识别二维码，备注「<b>云雀</b>」</div>
    <a class="wxw-btn" href="shop.html" data-keep-sc>去自助下单 →</a>
  </div>
  <button type="button" class="wxw-fab" id="wxwFab" aria-label="添加客服微信" aria-expanded="false" aria-controls="wxwCard">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.5 3C5.91 3 3 5.46 3 8.5c0 1.68.86 3.18 2.2 4.22L4.5 15l2.95-.98c.83.23 1.7.35 2.55.35 3.59 0 6.5-2.46 6.5-5.5S13.09 3 9.5 3z" fill="#22c55e"/><path d="M20 11c0-2.76-2.69-5-6-5-3.31 0-6 2.24-6 5s2.69 5 6 5c.78 0 1.53-.13 2.22-.36l2.28.76-.76-2.08c1.07-.88 1.76-2.17 1.76-3.56z" fill="#16a34a"/></svg>
  </button>
</div>`;

const JS = `
(function () {
  'use strict';
  var w = document.getElementById('wxWidget');
  var fab = document.getElementById('wxwFab');
  var closeBtn = document.getElementById('wxwClose');
  if (!w || !fab) return;
  function setOpen(open) {
    w.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  fab.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!w.classList.contains('open'));
  });
  if (closeBtn) closeBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (w.classList.contains('open') && !w.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  /* 卡片里的下单链接也带上 sharecode（防止本页主脚本先跑完没处理到它） */
  try {
    var sc = new URLSearchParams(window.location.search).get('sharecode') || '';
    if (sc) {
      var a = w.querySelector('a[data-keep-sc]');
      if (a) {
        var href = a.getAttribute('href') || '';
        if (href.indexOf('sharecode=') === -1) {
          a.setAttribute('href', href + (href.indexOf('?') === -1 ? '?' : '&') + 'sharecode=' + encodeURIComponent(sc));
        }
      }
    }
  } catch (e) {}
})();
`;

module.exports = { CSS, HTML, JS };
