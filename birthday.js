// Bất ngờ sinh nhật 28/12: "Viên ngọc thứ hai mươi tám".
// Chạy riêng như update.js để không đụng luồng đăng nhập/dữ liệu của app.
(function () {
  var VIDEO_SRC = 'birthday-28.mp4';
  var now = new Date();
  var isBirthday = now.getMonth() === 11 && now.getDate() === 28;
  var preview = /[?&]birthday=preview(?:&|$)/.test(location.search);
  var seenKey = 'birthday28_seen_' + now.getFullYear();

  var style = document.createElement('style');
  style.textContent = [
    '#birthdayReplay{width:100%;min-height:56px;border-radius:24px;border:2px solid var(--accent);background:var(--soft);color:var(--softfg);font:inherit;font-weight:800;cursor:pointer;box-shadow:0 5px 0 var(--jelly)}',
    '#birthdayOverlay{position:fixed;inset:0;z-index:60;background:rgba(20,24,52,.72);display:flex;align-items:center;justify-content:center;padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px))}',
    '#birthdayOverlay[hidden]{display:none!important}',
    '.birthday-card{width:min(430px,100%);max-height:100%;overflow:auto;background:linear-gradient(165deg,#FFF3EC,#FFE0EA);color:#27435A;border:3px solid #FFFCF8;border-radius:32px;box-shadow:0 14px 44px rgba(10,18,44,.45);padding:24px 20px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}',
    '.birthday-shell{font-size:58px;line-height:1}',
    '.birthday-card h2{font-family:"Baloo 2","Nunito",system-ui,sans-serif;font-size:30px;line-height:1.2;margin:0;color:#8F214E}',
    '.birthday-card p{margin:0;font-size:16px;line-height:1.55}',
    '.birthday-actions{display:flex;flex-direction:column;gap:10px;width:100%;margin-top:4px}',
    '.birthday-actions button{min-height:52px;border-radius:999px;border:2px solid #BFE0E6;background:#FFFCF8;color:#27435A;font:inherit;font-weight:800;cursor:pointer;padding:8px 18px}',
    '.birthday-actions .birthday-play{background:#B53468;border-color:#B53468;color:#fff;box-shadow:0 5px 0 #8F214E}',
    '#birthdayVideo{width:min(100%,calc((100dvh - 190px)*.5625));aspect-ratio:9/16;max-height:calc(100dvh - 190px);background:#10182e;border-radius:22px;display:block}',
    '#birthdayVideo[hidden]{display:none!important}',
    '.birthday-note{font-size:13px!important;color:#4F6A7D}'
  ].join('');
  document.head.append(style);

  var overlay = document.createElement('div');
  overlay.id = 'birthdayOverlay';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'birthdayTitle');
  overlay.innerHTML =
    '<div class="birthday-card">' +
      '<div class="birthday-shell" aria-hidden="true">🐚</div>' +
      '<h2 id="birthdayTitle">Chúc mừng sinh nhật Ngọt!</h2>' +
      '<p id="birthdayText">Hôm nay là ngày của em. Có một viên ngọc thứ hai mươi tám đang chờ em mở ra nè.</p>' +
      '<video id="birthdayVideo" controls playsinline preload="none" aria-label="Animation Viên ngọc thứ hai mươi tám"></video>' +
      '<div class="birthday-actions">' +
        '<button type="button" class="birthday-play" id="birthdayPlay">▶ Xem animation</button>' +
        '<button type="button" id="birthdayClose">Để sau</button>' +
      '</div>' +
      '<p class="birthday-note">Chạm xem mới phát tiếng. Xem lại bất cứ lúc nào ở trang Nhà mình.</p>' +
    '</div>';
  document.body.append(overlay);

  var video = overlay.querySelector('#birthdayVideo');
  var playBtn = overlay.querySelector('#birthdayPlay');
  var closeBtn = overlay.querySelector('#birthdayClose');
  var title = overlay.querySelector('#birthdayTitle');
  var text = overlay.querySelector('#birthdayText');
  var shell = overlay.querySelector('.birthday-shell');
  video.hidden = true;

  function markSeen() {
    try { localStorage.setItem(seenKey, '1'); } catch (e) {}
  }
  function seen() {
    try { return !!localStorage.getItem(seenKey); } catch (e) { return false; }
  }
  function openOverlay() {
    overlay.hidden = false;
    playBtn.focus({ preventScroll: true });
  }
  function closeOverlay() {
    markSeen();
    video.pause();
    overlay.hidden = true;
  }
  function playVideo() {
    markSeen();
    shell.hidden = true;
    title.textContent = 'Viên ngọc thứ hai mươi tám';
    text.hidden = true;
    video.hidden = false;
    playBtn.textContent = '↻ Xem lại từ đầu';
    closeBtn.textContent = 'Đóng';
    if (!video.getAttribute('src')) video.src = VIDEO_SRC;
    video.currentTime = 0;
    var p = video.play();
    if (p && p.catch) p.catch(function () {
      text.hidden = false;
      text.textContent = 'Chạm nút phát trên video để xem có tiếng nhé.';
    });
  }
  playBtn.onclick = playVideo;
  closeBtn.onclick = closeOverlay;
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeOverlay(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) closeOverlay();
  });
  video.addEventListener('ended', function () {
    playBtn.textContent = '↻ Xem lại từ đầu';
    closeBtn.textContent = 'Đóng';
  });

  // Nút xem lại luôn có ở trang Nhà mình, kể cả ngoài ngày 28/12.
  function addReplayButton() {
    if (document.getElementById('birthdayReplay')) return;
    var home = document.getElementById('home');
    if (!home) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'birthdayReplay';
    btn.textContent = '🎂 Xem lại “Viên ngọc thứ hai mươi tám”';
    btn.onclick = openOverlay;
    var event = home.querySelector('.event');
    if (event && event.nextSibling) home.insertBefore(btn, event.nextSibling);
    else home.append(btn);
  }

  // Chỉ tự mở lời chúc sau khi đã đăng nhập vào app, đúng ngày 28/12,
  // và một lần trên mỗi máy để không gây phiền. ?birthday=preview để kiểm tra.
  var autoShown = false;
  function maybeAutoShow() {
    addReplayButton();
    if (autoShown || (!preview && (!isBirthday || seen()))) return;
    var auth = document.getElementById('auth');
    if (auth && !auth.hidden) return;
    autoShown = true;
    setTimeout(openOverlay, 700);
  }
  maybeAutoShow();
  var authEl = document.getElementById('auth');
  if (authEl && window.MutationObserver) {
    new MutationObserver(maybeAutoShow).observe(authEl, { attributes: true, attributeFilter: ['hidden'] });
  }
  setInterval(maybeAutoShow, 3000);
})();
