/* 강사모집 지원기 · 무료 체험 크레딧 (정적 MVP, 이 기기에만 저장)
   - 지급: 처음 열 때 신규 가입 50 · 1/3 무료특강 코드 +100 · 14일 체험단 완주 코드 +500 (누적 최대 650)
   - 차감(2026-12-28 지니쌤 확정): 공고 자세히 보기 1 · 지원서 작성 5 · 지원 제출 5 (모두 공고별 1번)
     강의계획서 초안 10 · 만든 자료의 인쇄/PDF 저장 0(무료, 07:06 확정) · 시간표·서류함·실질 시급 0
   - 현금 가치가 없는 체험 크레딧. 판매하지 않으며, 리뷰·별점과 연결하지 않는다.
   - 코드 원문은 저장소에 넣지 않고 SHA-256 해시만 둔다. 같은 코드는 한 기기에서 1번만 쓸 수 있다.
   - 서버가 없어서 브라우저 데이터를 지우면 잔액도 사라진다(그 경우 가입 50은 다시 지급). */
(function () {
  'use strict';
  var KEY = 'ih_credits_v1';
  var SIGNUP = 50;
  var COSTS = { detail: 1, write: 5, submit: 5, plan: 10, print: 0 };
  var CODES = {"lecture":{"amt":100,"label":"1/3 \ubb34\ub8cc\ud2b9\uac15 \ucc38\uc5ec","until":"2027-01-31","hashes":["8a49153e8b6f6c3395c46ca31dbd79483cbc861e5cb5121e5da4dd25323fcd2b"]},"tester":{"amt":500,"label":"14\uc77c \uccb4\ud5d8\ub2e8 \uc644\uc8fc","until":"2027-03-31","hashes":["a3533df366f8ed0070a9e75fb228707dc18eb4bcd9ab7e1278d79f744205818f","554073d20f376937f1de5aad457cc9f23796b1a548d5b390b3d7999aa828bbb5","8d8828d5ed1970d8ebc107eb37cb9c0f920fa5814931fe660e5110e0db5a179b","77b7212394ea017562d9daf2deda2b4f7151f09179e7df5294ea4751b30e230f","c4c7ee38311fc937f34d24b6d36f70b7749c8961ae622f048972bb406c702329","15c968032537d481e81ded75ee4e8e73f525f0153b42f073c43ecae26f536d23","49c021f04b435452c30d97c98d7308bad9f1837a08f72009bbbfae38788e4998","b590ed13bf77119b034035eddf8400845889de967e19fab4f74bf5aa16ff2e41","55f4dc4f25a9effca6ab80d12478c8d668870af2e55a03ceeb71214c534ceeac","ebecf07b9f6e8757437731b5e0b27631390b7fc695b3a240f446415cee173e9e","c364aab1e22e9bf3ca68d6206c1497276f242b3354e7cc142cc57528e5cbf3c8","b10e488539c3fb27796e63d1c51b8f54f8258f5ff0470e4b9ce7366a6ec88263","94658f5cd4b256d943e6a913858f9b09b9d7dfa98f243df0098c633095934ba3","cd54b69063412ae9a7ae311f12aca09399dacd8a9aa7c0e0382502bdf14eff9c","8634294962d51698edd0e2644e99acfd5d47070d31daa7c8ab7fcf30b710f897","99a3642f0ec071a39cd85702c435426cd331c876ea73b6bd997c1740e3191feb","4e533afb241aa660a105fd6663fce952fd01e7af1fefb84840aa86defdf690a6","5982bc5bb450c2e5ca184ce153155366fe5d70228d4cba0bf201409785ad41b7","d6d1872517e0e7cc574053d2ff32d217f5ea95cf13b6aa4909e57b9a17b3700d","0c393527e12578594ea93145b6fb23e46d4751419ce2c962f97936d687f9697b","765b9117f78de63afd2c7140fd59df1788f972245dfce27d8d8820e947fa000f","ba31a3d3718aec389293bc240ec473a27e4e0e380e91d4a20c395233ebf07df0","3873a13b92a9d000d12e383f1b2f84a488bfa1b6f868c6bb23e889cfe16855cb","eabad20b255085a3ecb68c5566d96c698a1349a05d0bc8af957d9a1344f3e12f","db977c02ab7eead96b5391f22a92c88cd8d6488f2144503cefba24ea92027c69","69f85252aceb3d8a95b674c82c10e10b2c7c102af876a1ab760cf0db7fab9520","6ed1c86cd39044d3c6fd213a784e594994db9cda8533be0ec2bb826a913f3ab0","6691ad0dca2c38f8cdf342bf37c59697b983d489e6320aa7e7eed8f380bf0367","c46928e5c78f60af0454c927839181a06688d751c8d9b08f5fb7b9db8466a275","6bf49d6e98008e93614408259a0c6fa0630509a41012ae5c638723e4736fc99f","0ed271a5789637156d02cfe1abe565517e88563ef39dffcd5732cb77681082da","39421cd53eaee22879fed91c9902a7ccb18b997aecbab7343132d31186d7b3f0","a9020b9c1a5ccf15bb68f5b65e50b62a06ecea0ca70bf40bcb5e827a604b5694","7625ee8af9a263f14da5f8c9daaed9b8850cfa401e1e0abcbe5378eb0bbcf17d","a0430ba4f1e452fbb0b2e69bd10dbd0a795659baa1a80c658d55529dba97513b","5972e55c3fab6f5258c5077681c78ad032b95ee8827d3b095628276d9ef189a9","5bd562e29a2c870d0c092c3e2e52368357b8033c3a74a78fa92dbcfb9154c63a","3d19f41048be7964bb748bf90fa9286d2cbf1ced54ea6aaae9c95f87119c0007","ebc42bd8086304f207268b5fa8ef51b18ae71becec0b50458beae5bb3eb57e92","6ce51e3778b903670c18662836a8c311126d2480395cf96d33adf0610acf54e8"]}};
  var CH = window.IH_CHANNEL || 'web';

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
    if (!s || typeof s.bal !== 'number') {
      s = { bal: 0, log: [], used: {}, paid: {} };
      add(s, SIGNUP, '신규 가입 크레딧');
      save(s);
    }
    s.log = Array.isArray(s.log) ? s.log : [];
    s.used = s.used || {};
    s.paid = s.paid || {};
    return s;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function add(s, amt, why) {
    s.bal = Math.max(0, (s.bal || 0) + amt);
    s.log.unshift({ t: Date.now(), amt: amt, why: why });
    if (s.log.length > 50) s.log.length = 50;
  }
  var state = load();

  function norm(c) { return String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); }
  function sha256(text) {
    if (!(window.crypto && crypto.subtle && window.TextEncoder)) return Promise.reject(new Error('no-crypto'));
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    });
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  /* ---------- UI ---------- */
  var css =
    '.ihc-chip{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin:0 0 12px;padding:9px 12px;border:1px solid rgba(17,18,20,.08);border-radius:14px;background:var(--card,#fff);color:var(--text,#111214);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-align:left}' +
    '.ihc-chip b{font-size:15px;font-weight:900}' +
    '.ihc-chip .ihc-go{flex-shrink:0;font-size:12px;font-weight:800;padding:4px 9px;border-radius:999px;background:var(--fill,#eef0f3);color:var(--quiet,#555)}' +
    '.ihc-back{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(17,18,20,.46)}' +
    '.ihc-box{width:100%;max-width:400px;max-height:86vh;overflow-y:auto;background:var(--card,#fff);color:var(--text,#111214);border-radius:22px;padding:20px 18px 18px;box-shadow:0 20px 60px rgba(0,0,0,.25)}' +
    '.ihc-h{margin:0 0 4px;font-size:18px;font-weight:900;line-height:1.35}' +
    '.ihc-p{margin:0 0 12px;font-size:13.5px;line-height:1.55;color:var(--quiet,#555)}' +
    '.ihc-bal{display:flex;align-items:baseline;gap:6px;margin:6px 0 14px;font-size:14px;font-weight:700}.ihc-bal b{font-size:28px;font-weight:900}' +
    '.ihc-row{display:flex;gap:8px;margin-bottom:6px}.ihc-row input{flex:1;min-width:0;height:46px;border:0;border-radius:12px;background:var(--fill,#eef0f3);color:inherit;padding:0 12px;font:inherit;font-size:15px;letter-spacing:.04em;text-transform:uppercase}' +
    '.ihc-btn{height:46px;border:0;border-radius:12px;padding:0 16px;font:inherit;font-size:14.5px;font-weight:800;cursor:pointer;background:var(--fill,#eef0f3);color:var(--text,#111214)}' +
    '.ihc-btn.pri{background:var(--key,#111214);color:var(--on-key,#fff)}' +
    '.ihc-msg{min-height:20px;margin:0 0 10px;font-size:13px;font-weight:700}.ihc-msg.ok{color:var(--green,#1e7e34)}.ihc-msg.err{color:#d92d20}' +
    '.ihc-sub{margin:14px 0 6px;font-size:12.5px;font-weight:800;color:var(--quiet,#555)}' +
    '.ihc-list{margin:0;padding:0;list-style:none;font-size:13px;line-height:1.5}.ihc-list li{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid var(--fill,#eef0f3)}.ihc-list li:last-child{border-bottom:0}' +
    '.ihc-list .p{color:var(--green,#1e7e34);font-weight:800;white-space:nowrap}.ihc-list .m{color:var(--quiet,#555);font-weight:800;white-space:nowrap}' +
    '.ihc-acts{display:flex;gap:8px;margin-top:16px}.ihc-acts .ihc-btn{flex:1}';
  function injectCss() {
    if (document.getElementById('ihc-css')) return;
    var st = document.createElement('style');
    st.id = 'ihc-css';
    st.textContent = css;
    document.head.appendChild(st);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDate(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }

  function modal(html, onReady) {
    injectCss();
    var back = document.createElement('div');
    back.className = 'ihc-back';
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.innerHTML = '<div class="ihc-box">' + html + '</div>';
    document.body.appendChild(back);
    function close() { if (back.parentNode) back.parentNode.removeChild(back); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    if (onReady) onReady(back, close);
    return close;
  }

  function earnHtml() {
    var tester = CH === 'toss' ? '체험단 완주 코드' : '구글 플레이 14일 체험단 완주 코드';
    return '<ul class="ihc-list">' +
      '<li><span>처음 시작하면</span><span class="p">+' + SIGNUP + '</span></li>' +
      '<li><span>1/3 무료특강 참여 코드</span><span class="p">+100</span></li>' +
      '<li><span>' + tester + '</span><span class="p">+500</span></li>' +
    '</ul>';
  }
  function costHtml() {
    return '<ul class="ihc-list">' +
      '<li><span>시간표 · 내 서류함 · 실질 시급 계산</span><span class="m">무료</span></li>' +
      '<li><span>공고 자세히 보기 (공고별 1번)</span><span class="m">' + COSTS.detail + '</span></li>' +
      '<li><span>지원서 작성 (공고별 1번)</span><span class="m">' + COSTS.write + '</span></li>' +
      '<li><span>지원 제출 · 메일 복사 (공고별 1번)</span><span class="m">' + COSTS.submit + '</span></li>' +
      '<li><span>강의계획서 초안 만들기</span><span class="m">' + COSTS.plan + '</span></li>' +
      '<li><span>만든 강의계획서 인쇄 · PDF 저장</span><span class="m">무료</span></li>' +
    '</ul>';
  }

  function openWallet() {
    var logHtml = state.log.slice(0, 8).map(function (l) {
      return '<li><span>' + fmtDate(l.t) + ' · ' + esc(l.why) + '</span><span class="' + (l.amt >= 0 ? 'p' : 'm') + '">' + (l.amt >= 0 ? '+' : '') + l.amt + '</span></li>';
    }).join('');
    modal(
      '<h2 class="ihc-h">내 체험 크레딧</h2>' +
      '<p class="ihc-p">무료로 드리는 체험 크레딧이에요. 이 기기(브라우저)에만 저장되고, 돈으로 바꾸거나 살 수 없어요.</p>' +
      '<div class="ihc-bal"><b data-ihc-bal>' + state.bal + '</b>크레딧</div>' +
      '<div class="ihc-row"><input data-ihc-code maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="크레딧 코드" aria-label="크레딧 코드"><button class="ihc-btn pri" type="button" data-ihc-redeem>받기</button></div>' +
      '<p class="ihc-msg" data-ihc-msg role="status"></p>' +
      '<div class="ihc-sub">크레딧 받는 방법</div>' + earnHtml() +
      '<div class="ihc-sub">쓰는 곳</div>' + costHtml() +
      (logHtml ? '<div class="ihc-sub">최근 내역</div><ul class="ihc-list">' + logHtml + '</ul>' : '') +
      '<div class="ihc-acts"><button class="ihc-btn" type="button" data-ihc-close>닫기</button></div>',
      function (back, close) {
        var input = back.querySelector('[data-ihc-code]');
        var msg = back.querySelector('[data-ihc-msg]');
        back.querySelector('[data-ihc-close]').addEventListener('click', close);
        function go() {
          msg.className = 'ihc-msg';
          msg.textContent = '확인하는 중…';
          redeem(input.value).then(function (r) {
            msg.className = 'ihc-msg ' + (r.ok ? 'ok' : 'err');
            msg.textContent = r.msg;
            back.querySelector('[data-ihc-bal]').textContent = state.bal;
            if (r.ok) input.value = '';
          });
        }
        back.querySelector('[data-ihc-redeem]').addEventListener('click', go);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
      }
    );
  }

  function redeem(raw) {
    var c = norm(raw);
    if (!c) return Promise.resolve({ ok: false, msg: '코드를 넣어 주세요.' });
    return sha256('ih1:' + c).then(function (h) {
      var hit = null;
      Object.keys(CODES).forEach(function (k) { if (CODES[k].hashes.indexOf(h) !== -1) hit = CODES[k]; });
      if (!hit) return { ok: false, msg: '코드가 맞지 않아요. 다시 확인해 주세요.' };
      if (state.used[h]) return { ok: false, msg: '이 기기에서 이미 받은 코드예요.' };
      if (hit.until && today() > hit.until) return { ok: false, msg: '기간이 끝난 코드예요.' };
      state.used[h] = 1;
      add(state, hit.amt, hit.label);
      save(state);
      refreshChip();
      return { ok: true, msg: '+' + hit.amt + ' 크레딧을 받았어요! (' + hit.label + ')' };
    }, function () {
      return { ok: false, msg: '이 브라우저에서는 코드를 확인할 수 없어요. 최신 브라우저로 열어 주세요.' };
    });
  }

  /* spend(kind, label, onceKey) → Promise<boolean>. onceKey: 이미 낸 항목이면 다시 차감하지 않는다. */
  function spend(kind, label, onceKey) {
    var cost = COSTS[kind] || 0;
    if (!cost) return Promise.resolve(true);
    if (onceKey && state.paid[onceKey]) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var enough = state.bal >= cost;
      var done = false;
      function finish(v) { if (!done) { done = true; resolve(v); } }
      modal(
        '<h2 class="ihc-h">' + esc(label) + '</h2>' +
        (enough
          ? '<p class="ihc-p"><b>' + cost + ' 크레딧</b>을 써요. 지금 ' + state.bal + ' → 사용 후 ' + (state.bal - cost) + '</p>'
          : '<p class="ihc-p">크레딧이 부족해요. 필요 ' + cost + ' · 지금 ' + state.bal + '</p>' + earnHtml()) +
        '<div class="ihc-acts"><button class="ihc-btn" type="button" data-ihc-no>' + (enough ? '취소' : '닫기') + '</button>' +
        '<button class="ihc-btn pri" type="button" data-ihc-yes>' + (enough ? '사용하기' : '코드 넣기') + '</button></div>',
        function (back, close) {
          var obs = new MutationObserver(function () { if (!back.parentNode) { obs.disconnect(); finish(false); } });
          obs.observe(document.body, { childList: true });
          back.querySelector('[data-ihc-no]').addEventListener('click', function () { close(); });
          back.querySelector('[data-ihc-yes]').addEventListener('click', function () {
            if (!enough) { close(); openWallet(); return; }
            state = load();
            if (state.bal < cost) { close(); return; }
            add(state, -cost, label);
            if (onceKey) state.paid[onceKey] = 1;
            save(state);
            refreshChip();
            finish(true);
            close();
          });
        }
      );
    });
  }

  function refreshChip() {
    var els = document.querySelectorAll('[data-ihc-chip-bal]');
    for (var i = 0; i < els.length; i++) els[i].textContent = state.bal;
  }
  function mountChip() {
    injectCss();
    var host = document.querySelector('[data-credit-chip]');
    if (!host) return;
    host.innerHTML = '<button type="button" class="ihc-chip" aria-haspopup="dialog"><span>🎟️ 내 체험 크레딧 <b data-ihc-chip-bal>' + state.bal + '</b></span><span class="ihc-go">코드 넣기 · 내역</span></button>';
    host.querySelector('button').addEventListener('click', openWallet);
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY) { state = load(); refreshChip(); } });

  window.IHCredits = { spend: spend, redeem: redeem, open: openWallet, balance: function () { return state.bal; }, COSTS: COSTS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountChip); else mountChip();
})();
