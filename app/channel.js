/* 강사모집 지원기 · 채널 구분 (web / play / toss) — head에서 가장 먼저 읽는다.
   - toss 빌드는 이 파일 앞에서 window.IH_CHANNEL = 'toss' 를 넣는다.
   - play: 구글 플레이 앱(TWA)에서 열렸거나 ?src=play 로 들어온 경우.
   - 나머지는 web. <html data-ch="..."> 로 CSS에서 채널별 표시를 바꾼다. */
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
