/* 강사모집 지원기 · 채널 구분 (web / play / toss) — head에서 가장 먼저 읽는다.
   - toss 빌드는 이 파일 앞에서 window.IH_CHANNEL = 'toss' 를 넣는다.
   - play: 구글 플레이 앱(TWA)에서 열렸거나 ?src=play 로 들어온 경우.
   - 나머지는 web. <html data-ch="..."> 로 CSS에서 채널별 표시를 바꾼다. */
(function () {
  'use strict';
  /* 저장소(localStorage)를 막는 브라우저(일부 앱 내 브라우저·강한 개인정보 보호 설정)에서도 앱이 멈추지 않게
     메모리 저장소로 대신한다. 이 경우 창을 닫으면 입력한 내용이 사라지므로 안내를 띄운다. */
  var blocked = false;
  try { var k = '__ih_t'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); } catch (e) { blocked = true; }
  if (blocked) {
    var mem = {};
    var shim = {
      getItem: function (key) { key = String(key); return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : null; },
      setItem: function (key, v) { mem[String(key)] = String(v); },
      removeItem: function (key) { delete mem[String(key)]; },
      clear: function () { mem = {}; },
      key: function (i) { return Object.keys(mem)[i] || null; }
    };
    Object.defineProperty(shim, 'length', { get: function () { return Object.keys(mem).length; } });
    try { Object.defineProperty(window, 'localStorage', { value: shim, configurable: true }); } catch (e) {}
    window.IH_STORAGE_BLOCKED = true;
    document.addEventListener('DOMContentLoaded', function () {
      var bar = document.createElement('div');
      bar.setAttribute('role', 'status');
      bar.style.cssText = 'position:sticky;top:0;z-index:30;margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#fff4e5;color:#8a4b00;font-size:13px;font-weight:700;line-height:1.5';
      bar.textContent = '이 브라우저는 저장을 막고 있어서, 창을 닫으면 입력한 내용과 크레딧이 사라져요. 크롬이나 사파리에서 열어 주세요.';
      var main = document.querySelector('main') || document.body;
      main.insertBefore(bar, main.firstChild);
    });
  }
})();

(function () {
  'use strict';
  var ch = window.IH_CHANNEL;
  if (ch !== 'toss' && ch !== 'play' && ch !== 'web') {
    var q = '', s = '';
    try { q = new URLSearchParams(location.search).get('src') || ''; } catch (e) {}
    try { s = localStorage.getItem('ih_src') || ''; } catch (e) {}
    var twa = document.referrer.indexOf('android-app://org.dreamlabai.instructorhub') === 0;
    ch = (q === 'play' || twa || (!q && s === 'play')) ? 'play' : 'web';
  }
  window.IH_CHANNEL = ch;
  document.documentElement.setAttribute('data-ch', ch);
  if (ch === 'toss') {
    /* 토스: 외부 사이트로 나가는 링크는 열지 않고 주소만 복사한다 (앱인토스 외부 이동 금지). */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!/^(https?:|mailto:|tel:|sms:)/i.test(href)) return;
      e.preventDefault();
      e.stopPropagation();
      var done = function () {
        var t = document.querySelector('.toast');
        if (t) { t.textContent = '주소를 복사했어요. 필요하면 브라우저에 붙여 넣어 열어 주세요.'; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2200); }
      };
      var text = href.replace(/^mailto:/i, '');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
    }, true);
  }
})();
