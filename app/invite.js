/* 강사모집 지원기 · 초대 링크 / 초대 문구 복사
   - <div data-invite></div> 자리에 초대 카드를 그린다 (/apply/, /app/ 공용)
   - 초대 코드(선택)를 넣으면 링크에 ?ref=코드 가 붙는다. 코드는 이 기기에만 저장된다.
   - 서버가 없는 정적 페이지라 초대 인원은 자동으로 집계되지 않는다.
     (초대받은 사람이 홈페이지에서 무료특강을 신청하면 신청서의 유입경로에 ref 코드가 함께 남는다) */
(function () {
  'use strict';
  var BASE = 'https://dreamlabai.org/apply/';
  var KEY = 'ih_ref_code';
  var MSG = "강사 공고 실질 시급·대학부설 공신력·겹침 비교·강의계획서 초안까지 설치 없이 무료로 정리하는 '강사모집 지원기'!\n링크: ";

  function clean(v) { return String(v || '').trim().replace(/[^0-9A-Za-z가-힣_-]/g, '').slice(0, 20); }
  function getCode() { try { return clean(localStorage.getItem(KEY)); } catch (e) { return ''; } }
  function setCode(v) { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch (e) {} }
  function link() { var c = getCode(); return c ? BASE + '?ref=' + encodeURIComponent(c) : BASE; }
  function message() { return MSG + link(); }

  var css =
    '.iv-card{background:var(--card,#fff);border:1px solid rgba(17,18,20,.08);border-radius:20px;padding:18px 16px;margin-top:16px;color:var(--text,#111214)}' +
    '.iv-card h3{margin:0;font-size:16px;font-weight:800;letter-spacing:-.01em}' +
    '.iv-card .iv-sub{margin:6px 0 0;font-size:13.5px;line-height:1.6;color:var(--quiet,#5F6570)}' +
    '.iv-link{margin-top:12px;padding:11px 12px;border-radius:12px;background:var(--fill,#EFF1F4);font-size:13.5px;font-weight:700;word-break:break-all;user-select:all;-webkit-user-select:all}' +
    '.iv-btns{display:grid;gap:8px;margin-top:10px}' +
    '@media(min-width:520px){.iv-btns{grid-template-columns:1fr 1fr}}' +
    '.iv-btn{min-height:48px;border:0;border-radius:14px;font:inherit;font-size:15px;font-weight:800;cursor:pointer;padding:0 14px}' +
    '.iv-btn:active{transform:scale(.98)}' +
    '.iv-copy{background:var(--key,#111214);color:var(--on-key,#fff)}' +
    '.iv-kakao{background:#FEE500;color:#191600}' +
    '.iv-share{background:var(--fill,#EFF1F4);color:var(--text,#111214)}' +
    '.iv-code{display:flex;gap:8px;align-items:center;margin-top:12px}' +
    '.iv-code input{flex:1;min-width:0;height:44px;border-radius:12px;border:1px solid rgba(17,18,20,.12);background:var(--card,#fff);color:inherit;padding:0 12px;font:inherit;font-size:15px}' +
    '.iv-code button{height:44px;border-radius:12px;border:0;padding:0 14px;font:inherit;font-weight:800;background:var(--fill,#EFF1F4);color:inherit;cursor:pointer;white-space:nowrap}' +
    '.iv-note{margin:10px 0 0;font-size:12px;line-height:1.6;color:var(--faint,#8B929C)}' +
    '.iv-fallback{margin-top:10px}.iv-fallback p{margin:0 0 6px;font-size:13px;font-weight:700;color:var(--quiet,#5F6570)}' +
    '.iv-fallback textarea{width:100%;box-sizing:border-box;min-height:96px;border-radius:12px;border:1px solid rgba(17,18,20,.12);padding:10px;font:inherit;font-size:14px;background:var(--card,#fff);color:inherit}' +
    '.iv-toast{position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(12px);opacity:0;background:#111214;color:#fff;padding:12px 18px;border-radius:999px;font-size:14px;font-weight:700;z-index:9999;transition:opacity .2s,transform .2s;pointer-events:none;max-width:calc(100% - 32px);text-align:center}' +
    '.iv-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}' +
    '@media(prefers-color-scheme:dark){.iv-card{border-color:rgba(255,255,255,.08)}.iv-code input,.iv-fallback textarea{border-color:rgba(255,255,255,.14)}.iv-toast{background:#F4F5F7;color:#111214}}';

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'iv-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2400);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text, card, okMsg) {
    function done() { hideFallback(card); toast(okMsg); }
    function fail() { if (legacyCopy(text)) done(); else showFallback(card, text); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fail);
    else fail();
  }

  function showFallback(card, text) {
    var box = card.querySelector('.iv-fallback');
    box.hidden = false;
    var ta = box.querySelector('textarea');
    ta.value = text; ta.focus(); ta.select();
  }
  function hideFallback(card) { card.querySelector('.iv-fallback').hidden = true; }

  function render(host) {
    var card = document.createElement('div');
    card.className = 'iv-card';
    card.innerHTML =
      '<h3>🔗 동료 강사에게 초대 링크 보내기</h3>' +
      '<p class="iv-sub">복사 버튼을 누른 뒤 카톡·문자에 붙여넣기만 하면 돼요.</p>' +
      '<div class="iv-link" data-iv-link></div>' +
      '<div class="iv-btns">' +
        '<button type="button" class="iv-btn iv-copy" data-iv="link">초대 링크 복사</button>' +
        '<button type="button" class="iv-btn iv-kakao" data-iv="msg">카톡 초대 문구 복사</button>' +
        (navigator.share ? '<button type="button" class="iv-btn iv-share" data-iv="share">바로 공유하기</button>' : '') +
      '</div>' +
      '<div class="iv-code">' +
        '<input type="text" maxlength="20" placeholder="내 초대 코드 (선택) 예: jini01" aria-label="내 초대 코드" data-iv-code>' +
        '<button type="button" data-iv="save">링크에 넣기</button>' +
      '</div>' +
      '<div class="iv-fallback" hidden><p>자동 복사가 안 되는 화면이에요. 아래 글을 길게 눌러 복사해 주세요.</p><textarea readonly></textarea></div>' +
      '<p class="iv-note">받은 분은 무료특강 후기·오픈톡방 인증 후 받은 입장 코드로 열 수 있어요. 입장 코드는 링크에 넣지 마세요. 초대 코드는 누가 소개했는지 링크에 표시해 주는 용도예요. 영문·숫자로 정하면 링크가 깔끔해요. 코드는 이 기기에만 저장되고, 초대한 인원이 자동으로 집계되지는 않아요.</p>';
    host.appendChild(card);
    var linkEl = card.querySelector('[data-iv-link]');
    var input = card.querySelector('[data-iv-code]');
    function refresh() { linkEl.textContent = link(); }
    input.value = getCode();
    refresh();
    card.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-iv]');
      if (!b) return;
      var act = b.getAttribute('data-iv');
      if (act === 'link') copy(link(), card, '링크가 복사됐어요! 카톡이나 문자에 붙여넣기 하세요');
      else if (act === 'msg') copy(message(), card, '초대 문구가 복사됐어요! 카톡에 붙여넣기 하세요');
      else if (act === 'share') navigator.share({ title: '강사모집 지원기', text: MSG.replace(/\n링크: $/, ''), url: link() }).catch(function () {});
      else if (act === 'save') {
        var v = clean(input.value);
        input.value = v; setCode(v); refresh();
        document.querySelectorAll('.iv-card [data-iv-link]').forEach(function (el) { el.textContent = link(); });
        toast(v ? '초대 코드를 링크에 넣었어요' : '초대 코드를 지웠어요');
      }
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); card.querySelector('[data-iv="save"]').click(); } });
  }

  function init() {
    var hosts = document.querySelectorAll('[data-invite]');
    if (!hosts.length) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    hosts.forEach(render);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
