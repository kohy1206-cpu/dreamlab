/* 강사모집 지원기 · 입장 코드 화면 (/apply/, /app/ 공용)
   - 무료특강 후기·오픈톡방 인증 참여자에게만 코드를 알려 주는 방식
   - 코드는 아래 CODE 한 곳만 바꾸면 된다. 바꾸면 예전 코드로 열어 둔 기기도 다시 입력해야 한다.
   - ?code=코드 로 들어오면 자동으로 열리고, 주소창에서 코드는 지워진다.
   - 구글 플레이 앱(TWA) 안에서 열리면 코드 없이 열린다 (플레이 심사·테스터용).
   - 정적 웹이라 소스 보기로 코드를 알 수 있다. 일반 공유를 막는 정도의 장치이고 보안 장치는 아니다. */
(function () {
  'use strict';
  var CODE = 'dreamlab0103';
  var KEY = 'ih_unlocked';
  var OPEN_CHAT = 'https://open.kakao.com/o/g3pg6Yqg';
  var TWA_REF = 'android-app://org.dreamlabai.instructorhub';

  function norm(v) { return String(v || '').trim().toLowerCase(); }
  function save() { try { localStorage.setItem(KEY, norm(CODE)); } catch (e) {} }
  function isOpen() { try { return localStorage.getItem(KEY) === norm(CODE); } catch (e) { return false; } }

  var root = document.documentElement;
  try {
    var params = new URLSearchParams(location.search);
    var given = params.get('code');
    if (given !== null) {
      if (norm(given) === norm(CODE)) save();
      params.delete('code');
      if (history.replaceState) history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : '') + location.hash);
    }
    if (document.referrer.indexOf(TWA_REF) === 0) save();
  } catch (e) {}
  if (isOpen()) return;

  root.classList.add('ih-locked');
  var st = document.createElement('style');
  st.textContent =
    'html.ih-locked body>*:not(#ih-gate){display:none!important}' +
    'html.ih-locked body{overflow:hidden}' +
    '#ih-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px 18px;background:#F6F7F9;color:#111214;font-family:inherit;overflow:auto}' +
    '#ih-gate .g-box{width:100%;max-width:400px;background:#fff;border-radius:24px;padding:26px 20px;box-shadow:0 8px 28px rgba(0,0,0,.08);text-align:center}' +
    '#ih-gate .g-ic{font-size:36px;line-height:1}' +
    '#ih-gate h1{margin:12px 0 0;font-size:21px;line-height:1.35;font-weight:800;letter-spacing:-.02em}' +
    '#ih-gate .g-sub{margin:8px 0 0;font-size:14.5px;line-height:1.65;color:#5F6570}' +
    '#ih-gate form{margin-top:18px;display:grid;gap:10px}' +
    '#ih-gate input{height:52px;border-radius:14px;border:1px solid rgba(17,18,20,.14);padding:0 14px;font:inherit;font-size:17px;text-align:center;letter-spacing:.04em;background:#fff;color:#111214}' +
    '#ih-gate input.bad{border-color:#D93025}' +
    '#ih-gate button{height:52px;border:0;border-radius:14px;background:#111214;color:#fff;font:inherit;font-size:16px;font-weight:800;cursor:pointer}' +
    '#ih-gate .g-err{min-height:20px;margin:0;font-size:13.5px;font-weight:700;color:#D93025}' +
    '#ih-gate .g-how{margin-top:14px;padding:14px;border-radius:16px;background:#EFF1F4;text-align:left;font-size:13.5px;line-height:1.65;color:#3B4048}' +
    '#ih-gate .g-how b{color:#111214}' +
    '#ih-gate .g-kakao{display:flex;align-items:center;justify-content:center;margin-top:12px;height:48px;border-radius:14px;background:#FEE500;color:#191600;font-weight:800;text-decoration:none}' +
    '#ih-gate .g-foot{margin-top:14px;font-size:12px;color:#8B929C}#ih-gate .g-foot a{color:#5F6570}' +
    '@media(prefers-color-scheme:dark){#ih-gate{background:#101114;color:#F4F5F7}#ih-gate .g-box{background:#1B1D22;box-shadow:none}#ih-gate .g-sub{color:#B6BAC4}#ih-gate input{background:#101114;color:#F4F5F7;border-color:rgba(255,255,255,.16)}#ih-gate button{background:#F4F5F7;color:#111214}#ih-gate .g-how{background:rgba(255,255,255,.07);color:#C9CDD5}#ih-gate .g-how b{color:#F4F5F7}}';
  (document.head || root).appendChild(st);

  function render() {
    if (document.getElementById('ih-gate')) return;
    var g = document.createElement('div');
    g.id = 'ih-gate';
    g.setAttribute('role', 'dialog');
    g.setAttribute('aria-modal', 'true');
    g.setAttribute('aria-labelledby', 'ih-gate-t');
    g.innerHTML =
      '<div class="g-box">' +
        '<div class="g-ic" aria-hidden="true">🔑</div>' +
        '<h1 id="ih-gate-t">무료특강 후기·오픈톡방<br>인증 참여자 전용이에요</h1>' +
        '<p class="g-sub">강사모집 지원기는 입장 코드를 받은 분만 열 수 있어요. 받은 코드를 넣어 주세요.</p>' +
        '<form novalidate>' +
          '<input type="text" inputmode="latin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="입장 코드" aria-label="입장 코드">' +
          '<p class="g-err" aria-live="polite"></p>' +
          '<button type="submit">입장하기</button>' +
        '</form>' +
        '<div class="g-how"><b>코드는 어떻게 받나요?</b><br>지니쌤 무료특강을 듣고 오픈톡방에 후기를 남기시거나, 오픈톡방에서 참여 인증을 하시면 입장 코드를 알려 드려요. 한 번 입장하면 이 기기에서는 다시 넣지 않아도 돼요.</div>' +
        '<a class="g-kakao" href="' + OPEN_CHAT + '" target="_blank" rel="noopener">💬 오픈톡방에서 코드 받기</a>' +
        '<p class="g-foot"><a href="/privacy/">개인정보처리방침</a> · 한국AI활용지도사교육연구협회</p>' +
      '</div>';
    document.body.appendChild(g);
    var form = g.querySelector('form'), input = g.querySelector('input'), err = g.querySelector('.g-err');
    input.addEventListener('input', function () { input.classList.remove('bad'); err.textContent = ''; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (norm(input.value) === norm(CODE)) {
        save();
        root.classList.remove('ih-locked');
        g.parentNode.removeChild(g);
        try { window.scrollTo(0, 0); } catch (x) {}
      } else {
        input.classList.add('bad');
        err.textContent = input.value.trim() ? '코드가 맞지 않아요. 다시 확인해 주세요.' : '입장 코드를 넣어 주세요.';
        input.focus();
      }
    });
    setTimeout(function () { input.focus(); }, 50);
  }
  if (document.body) render(); else document.addEventListener('DOMContentLoaded', render);
})();
