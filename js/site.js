/* 공통 머리글·바닥글·하단 고정 바 — 모든 페이지가 이 파일 하나로 같은 메뉴를 씁니다 */
(function () {
  var LINKS = {
    freeClass: "https://docs.google.com/forms/d/e/1FAIpQLSfWcd2ucS_sU09gJhl0FLpq1i506Ifpj68sUge5fT7H38iLuA/viewform",
    openChat: "https://open.kakao.com/o/g3pg6Yqg",
    kakaoChannel: "https://pf.kakao.com/_qHhpG",
    kakaoChat: "https://pf.kakao.com/_qHhpG/chat",
    pqi: "https://pqi.or.kr/inf/qul/infQulBasDetail.do?searchQulId=117865", /* 민간자격정보서비스 · AI활용지도사 등록 확인 */
    kakaoStore: "https://store.kakao.com/dreamlab", /* 카카오 스토어 기본(강사되기) */
    storeByPage: { /* 페이지별 '카카오 스토어에서 신청' 결제창 */
      "ai": "https://store.kakao.com/dreamlab",
      "ss": "https://store.kakao.com/dreamlab/products/760301807",
      "cs": "https://store.kakao.com/dreamlab/products/685869221"
    },
    freePopup: true, /* true: 무료특강 버튼 → 홈페이지 안 신청창(구글시트 저장) / false: 기존 구글폼으로 이동 */
    visitLog: true, /* 방문 기록(2026-12-10 켬): 개인정보 없이 페이지·유입경로만 구글시트 「방문기록」 탭에 */
    inquiryEndpoint: "https://script.google.com/macros/s/AKfycbway5b3rpSJdRnVYIrIGo1CEvw5j32J5yF5k-7sboxI-3oiNjXH8n40nk-wmTXGi8h1rg/exec", /* 구글 Apps Script 웹앱 주소를 넣으면 강의 문의가 구글시트로 저장됨 */
    certEndpoint: "https://script.google.com/macros/s/AKfycbyBO3-ahu84GojyE8Ufgj1BJn948yyxjzhnJ_6tTOKuE_NlO41YHcKYlICi_G1TakrB/exec", /* 자격 조회: 구글시트 「자격원장」 Apps Script 웹앱 주소 (구글시트_연결/자격조회.gs 참고) */
    linkPage: "https://link.inpock.co.kr/dreamtech",
    lectureSite: "https://dreamlab.liveklass.com/",
    blog: "https://blog.naver.com/dreamtech_n",
    youtube: "https://www.youtube.com/@%EB%93%9C%EB%A6%BC%EB%9E%A9",
    tiktok: "https://www.tiktok.com/@dreamlabai.org",
    facebook: "https://www.facebook.com/dreamlab8833",
    instagram: "https://www.instagram.com/genie67798833/",
    threads: "https://www.threads.com/@genie67798833"
  };
  window.KAIA_LINKS = LINKS;

  /* 다음 무료특강 날짜: 매월 첫째 주 일요일 저녁 8시 30분(한국 시간). 그 시간이 지나면 다음 달로 자동 변경 (안내 메일과 같은 규칙) */
  function nextFreeClass(now) {
    now = now || new Date();
    var k = new Date(now.getTime() + 9 * 3600e3), y = k.getUTCFullYear(), m = k.getUTCMonth();
    for (var i = 0; i < 3; i++) {
      var d = 1 + (7 - new Date(Date.UTC(y, m, 1)).getUTCDay()) % 7;
      if (Date.UTC(y, m, d, 11, 30) > now.getTime()) return (m + 1) + "월 " + d + "일(일) 저녁 8시 30분";
      m++; if (m > 11) { m = 0; y++; }
    }
    return "매월 첫째 주 일요일 저녁 8시 30분";
  }
  window.KAIA_NEXT_FREE = nextFreeClass;
  function fillNextFree() { document.querySelectorAll(".js-next-free").forEach(function (el) { el.textContent = nextFreeClass(); }); }
  fillNextFree(); document.addEventListener("DOMContentLoaded", fillNextFree);

  /* 페이지 주소(짧은 주소): tc 소속강사소개 · vf 자격 조회 · qa 문의하기(강의·AX·컨설팅 통합) · ai AI 강사되기 · ss 유튜브 쇼핑쇼츠 · ax AX 업무 자동화 · cs 강사를 위한 1:1 컨설팅 · ar AI 자료실 */
  /* 맨 위 메뉴: 묶음(▾ 펼침) + 단독 메뉴 + 문의하기 강조 버튼 */
  var NAV = [
    { label: "협회", items: [["tc", "소속강사소개"], ["vf", "자격 조회"]] },
    { label: "교육과정", items: [["ai", "AI 강사되기"], ["ss", "유튜브 쇼핑쇼츠"], ["ax", "AX 업무 자동화"], ["cs", "강사를 위한 1:1 컨설팅"]] },
    { link: ["ar", "AI 자료실"] }
  ];
  var NAV_CTA = ["qa", "문의하기"];
  /* 바닥글 '바로가기'에는 모든 페이지를 펼쳐서 보여 줌 */
  var MENU = [
    ["tc", "소속강사소개"],
    ["vf", "자격 조회"],
    ["qa", "문의하기"],
    ["ai", "AI 강사되기"],
    ["ss", "유튜브 쇼핑쇼츠"],
    ["ax", "AX 업무 자동화"],
    ["cs", "강사를 위한 1:1 컨설팅"],
    ["ar", "AI 자료실"]
  ];
  /* 이 파일(js/site.js) 위치로 홈페이지 맨 위 주소를 알아냄 → 어느 폴더의 페이지에서도 링크가 맞게 */
  var me = document.currentScript || document.querySelector('script[src*="js/site.js"]');
  var ROOT = me ? me.src.replace(/js\/site\.js.*$/, "") : "./";
  var here = location.href.indexOf(ROOT) === 0 ? location.href.slice(ROOT.length).split(/[\/?#]/)[0] : "";
  if (here === "index.html") here = "";
  window.KAIA_ROOT = ROOT;

  function navLink(m, cls) {
    return '<a ' + (cls ? 'class="' + cls + '" ' : "") + 'href="' + ROOT + m[0] + '/"' + (m[0] === here ? ' aria-current="page"' : "") + ">" + m[1] + "</a>";
  }
  var nav = NAV.map(function (g, i) {
    if (g.link) return navLink(g.link);
    var cur = g.items.some(function (m) { return m[0] === here; });
    return '<div class="nav-group' + (cur ? " cur" : "") + '">' +
      '<button class="nav-top" type="button" aria-expanded="false" aria-controls="nav-sub-' + i + '">' + g.label + "</button>" +
      '<div class="nav-sub" id="nav-sub-' + i + '">' + g.items.map(function (m) { return navLink(m); }).join("") + "</div></div>";
  }).join("") + navLink(NAV_CTA, "nav-cta");

  var head = document.getElementById("site-head");
  if (head) {
    head.className = "site-head";
    head.innerHTML =
      '<div class="wrap head-row">' +
      '<a class="logo" href="' + ROOT + '"><img class="logo-mark" src="' + ROOT + 'img/dreamlab-mark.png" width="96" height="96" alt="">' +
      '<span class="logo-text"><b>한국AI활용지도사교육연구협회</b><small>DREAMLAB · 드림랩</small></span></a>' +
      '<nav class="nav" id="main-nav" aria-label="주 메뉴">' + nav + "</nav>" +
      '<button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav">메뉴</button>' +
      "</div>";
  }

  var foot = document.getElementById("site-foot");
  if (foot) {
    foot.className = "site-foot";
    foot.innerHTML =
      '<div class="wrap"><div class="foot-grid">' +
      "<div><img class=\"foot-logo\" src=\"" + ROOT + "img/dreamlab-logo.jpg\" width=\"120\" height=\"120\" alt=\"드림랩 로고\"><h4>한국AI활용지도사교육연구협회</h4><p>경력을 쉬었던 분, 은퇴 후 인생 2막을 준비하는 분이<br>AI강사와 크리에이터로 다시 일하도록 돕습니다.</p></div>" +
      "<div><h4>바로가기</h4><ul>" + MENU.map(function (m) { return '<li><a href="' + ROOT + m[0] + '/">' + m[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>채널</h4><ul>" +
      '<li><a href="' + LINKS.youtube + '" target="_blank" rel="noopener">유튜브 · 드림랩</a></li>' +
      '<li><a href="' + LINKS.blog + '" target="_blank" rel="noopener">네이버 블로그</a></li>' +
      '<li><a href="' + LINKS.kakaoChannel + '" target="_blank" rel="noopener">드림랩 카카오톡 채널</a></li>' +
      '<li><a href="' + LINKS.openChat + '" target="_blank" rel="noopener">드림랩 오픈톡방</a></li>' +
      '<li><a href="' + LINKS.instagram + '" target="_blank" rel="noopener me">인스타그램 · 지니쌤</a></li>' +
      '<li><a href="' + LINKS.threads + '" target="_blank" rel="noopener me">스레드 · 지니쌤</a></li>' +
      '<li><a href="' + LINKS.tiktok + '" target="_blank" rel="noopener">틱톡</a></li>' +
      '<li><a href="' + LINKS.facebook + '" target="_blank" rel="noopener">페이스북</a></li>' +
      "</ul></div></div>" +
      '<div class="foot-legal">' +
      '<div class="legal-block"><h5>한국AI활용지도사교육연구협회 <em>비영리 단체</em></h5><ul>' +
      '<li>협회장 고현미(지니쌤)</li>' +
      '<li>고유번호 558-82-76612</li>' +
      '<li>민간자격 AI활용지도사 등록번호 2024-005198 (<a href="' + LINKS.pqi + '" target="_blank" rel="noopener">등록 확인</a> · <a href="' + ROOT + 'vf/">자격증 진위 조회</a>)</li>' +
      '<li>소재지 경기도 용인시 기흥구 공세로 150-29, B01-G432호(공세동, 테라스가든)</li>' +
      '<li>문의 010-6779-8833 (강의 중일 수 있어 문자 주시면 답변드려요)</li>' +
      '<li>이메일 dreamlab8833@gmail.com</li></ul></div>' +
      '<div class="legal-block"><h5>이즈원주식회사 <em>수익사업 · 교육상품 판매</em></h5><ul>' +
      '<li>대표 고현미</li>' +
      '<li>사업자등록번호 244-87-03480</li>' +
      '<li>통신판매업 신고 제2025-용인기흥-0878호</li>' +
      '<li>주소 경기도 용인시 기흥구 금화로 3, 202-에프25호(상갈동)</li></ul></div>' +
      '<p class="legal-note">협회 과정의 수강료 결제와 판매는 이즈원주식회사가 카카오 스토어에서 진행합니다.<br>© 한국AI활용지도사교육연구협회</p></div></div>';
  }

  var dock = document.getElementById("dock");
  if (dock) {
    dock.className = "dock";
    var custom = dock.getAttribute("data-buttons");
    dock.innerHTML = '<div class="wrap">' + (custom ||
      ('<a class=\"btn btn-primary js-free\" aria-label=\"무료특강 신청\" href=\"' + (LINKS.freePopup ? "#free-apply" : LINKS.freeClass) + '\"' + (LINKS.freePopup ? "" : ' target=\"_blank\" rel=\"noopener\"') + '><span class="lbl-lg">무료특강 신청</span><span class="lbl-sm">무료특강<br>신청</span></a>' +
       '<a class=\"btn btn-ask\" href=\"' + ROOT + 'qa/#form\">문의하기</a>' +
       '<a class=\"btn btn-kakao\" aria-label=\"카카오톡 채널 추가하고 소식받기\" href=\"' + LINKS.kakaoChannel + '\" target=\"_blank\" rel=\"noopener\"><span class="lbl-lg">채널 추가하고 소식받기</span><span class="lbl-sm">채널 추가<br>소식받기</span></a>')) + "</div>";
  }

  /* 오른쪽 아래 떠 있는 카카오톡 상담 버튼 (1:1 채팅 → 카나나 상담매니저가 답변) */
  if (!document.querySelector(".kakao-fab")) {
    var fab = document.createElement("a");
    fab.className = "kakao-fab";
    fab.href = LINKS.kakaoChat; fab.target = "_blank"; fab.rel = "noopener";
    fab.setAttribute("aria-label", "카카오톡 AI 챗봇 상담 (24시간)");
    fab.title = "카카오톡 AI 챗봇 상담 (24시간)";
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.86 1.88 5.37 4.7 6.78-.2.74-.74 2.7-.85 3.12-.13.52.19.51.4.37.17-.11 2.62-1.78 3.68-2.5.67.1 1.37.15 2.07.15 5.52 0 10-3.58 10-8S17.52 3 12 3z"/></svg><span>TALK</span><em class="fab-tip">AI챗봇상담 24시</em>';
    document.body.appendChild(fab);
  }

  /* 카카오 스토어 신청 버튼 */
  document.querySelectorAll(".js-store").forEach(function (a) { a.href = a.getAttribute("data-store") || LINKS.storeByPage[here] || LINKS.kakaoStore || LINKS.kakaoChat; a.target = "_blank"; a.rel = "noopener"; });

  /* PC에서 문자 버튼: 문자 앱이 없으므로 번호 팝업 + 복사 */
  var isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (window.matchMedia && matchMedia("(pointer: coarse)").matches);
  if (!isMobile) {
    var pop = document.createElement("div");
    pop.className = "sms-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-modal", "true"); pop.setAttribute("aria-labelledby", "sms-pop-t");
    pop.innerHTML =
      '<div class="sms-box">' +
      '<button type="button" class="sms-x" aria-label="닫기">×</button>' +
      '<p class="sms-ic" aria-hidden="true">💬</p>' +
      '<h3 id="sms-pop-t">휴대폰으로 문자 주세요</h3>' +
      '<p class="sms-sub">강의 중일 수 있어 문자 주시면 확인 후 답변드립니다.</p>' +
      '<div class="sms-num"><b>010-6779-8833</b><button type="button" class="btn btn-primary sms-copy">번호 복사</button></div>' +
      '<p class="sms-msg" aria-live="polite"></p>' +
      '<p class="sms-or">또는 PC에서 바로 <a href="' + LINKS.kakaoChat + '" target="_blank" rel="noopener">카카오톡으로 상담하기</a></p>' +
      "</div>";
    document.body.appendChild(pop);
    var msg = pop.querySelector(".sms-msg"), lastFocus = null, body = "";
    function closePop() { pop.classList.remove("open"); if (lastFocus) lastFocus.focus(); }
    function copyText(t) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
      return new Promise(function (ok, no) {
        var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); }
        document.body.removeChild(ta);
      });
    }
    pop.querySelector(".sms-copy").addEventListener("click", function () {
      copyText("010-6779-8833").then(function () { msg.textContent = "✔ 번호를 복사했어요. 휴대폰 문자에 붙여 넣어 보내 주세요." + (body ? " (내용 예: " + body + ")" : ""); })
        .catch(function () { msg.textContent = "복사가 안 되면 번호를 직접 적어 주세요: 010-6779-8833"; });
    });
    pop.querySelector(".sms-x").addEventListener("click", closePop);
    pop.addEventListener("click", function (e) { if (e.target === pop) closePop(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop.classList.contains("open")) closePop(); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="sms:"]'); if (!a) return;
      e.preventDefault(); lastFocus = a; msg.textContent = "";
      var m = a.getAttribute("href").match(/body=([^&]*)/); body = m ? decodeURIComponent(m[1]) : "";
      pop.classList.add("open"); pop.querySelector(".sms-copy").focus();
    });
  }

  /* ---------- 무료특강 신청창 ---------- */
  (function () {
    /* 처음 들어온 경로 기억: 짧은 주소(dreamlabai.org/ig 등) → ?from=ig → 이 브라우저에 90일간 저장.
       여러 페이지를 둘러보다가 며칠 뒤 신청해도 '마지막으로 누른 짧은 주소'가 기록됩니다. */
    var SRC = { ig: "인스타그램", yt: "유튜브", tt: "틱톡", fb: "페이스북", dg: "당근", blog: "네이버 블로그", kt: "카카오톡 채널", oc: "오픈톡방", live: "실시간 온라인 강의", off: "오프라인 강의", qr: "QR코드", th: "스레드", clip: "네이버 클립", cafe: "네이버 카페" };
    function srcName(v) { return SRC[v] || v; }
    /* 유입경로 두 가지를 기억합니다(같은 브라우저 기준, 90일)
       - 처음 유입경로: 우리 사이트를 처음 알게 된 곳 (한 번 정해지면 그대로)
       - 최근 유입경로: 가장 최근에 누른 짧은 주소 (짧은 주소로 들어올 때마다 새로 기록) */
    var DAY90 = 90 * 864e5;
    function load(k) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v && Date.now() - v.t <= DAY90 ? v : null; } catch (x) { return null; } }
    function keep(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (x) {} }
    var viaCode = "";   /* 이번에 짧은 주소(?from=)로 들어왔으면 그 코드 */
    try {
      var q = new URLSearchParams(location.search), code = q.get("from") || q.get("utm_source") || "";
      viaCode = code;
      var ref = "";
      if (!code && document.referrer) { var rh = new URL(document.referrer).hostname.replace(/^www\./, ""); if (rh && rh !== location.hostname.replace(/^www\./, "")) ref = rh; }
      var now = { s: code ? srcName(code) : ref ? ref + " (링크)" : "직접 방문", t: Date.now() };
      var last = load("kaia_src"), first = load("kaia_first");
      if (!first) keep("kaia_first", last || now);          /* 예전 방식으로 기억된 경로가 있으면 그게 '처음' */
      if (code || ref || !last) keep("kaia_src", now);       /* 짧은 주소·다른 사이트 링크로 오면 최근 경로 갱신 */
      if (code && history.replaceState) { q.delete("from"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash); }
      /* 방문 기록(2026-12-10): 개인정보 없이 페이지·유입경로만, 같은 창에서 페이지마다 1번.
         LINKS.visitLog 가 true 일 때만 보냄 — Apps Script(강의문의_저장.gs)에 '방문' 처리를 넣고 새 버전 배포한 뒤에 켤 것 */
      var vk = "kaia_v_" + location.pathname;
      if (LINKS.visitLog && LINKS.inquiryEndpoint && /dreamlabai\.org$/.test(location.hostname) && !sessionStorage.getItem(vk)) {
        sessionStorage.setItem(vk, "1");
        var f0 = load("kaia_first");
        fetch(LINKS.inquiryEndpoint, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ "구분": "방문", "페이지": location.pathname, "유입경로": now.s, "처음 유입경로": f0 ? f0.s : now.s }) }).catch(function () {});
      }
    } catch (e) {}
    function getSrc() {
      var f = load("kaia_first"), l = load("kaia_src");
      return { first: f ? f.s : "알 수 없음", firstDay: f ? new Date(f.t).toLocaleDateString("ko-KR") : "", last: l ? l.s : "알 수 없음" };
    }
    window.KAIA_SRC = getSrc;
    if (!LINKS.freePopup || !LINKS.inquiryEndpoint) return;
    var box = document.createElement("div");
    box.className = "fc-pop"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "fc-t");
    box.innerHTML =
      '<div class="fc-box"><button type="button" class="fc-x" aria-label="닫기">×</button>' +
      '<form class="fc-form" novalidate>' +
      '<p class="fc-badge">매월 첫째 주 일요일 저녁 8:30 · Zoom</p>' +
      '<h3 id="fc-t">매월 열리는 <em>최신 AI 실습 무료특강</em>에 초대해 드립니다</h3>' +
      '<p class="fc-when">다음 특강 <b>' + nextFreeClass() + '</b></p>' +
      '<p class="fc-sub">이름과 연락처를 남겨 주시면 문자·카톡, 이메일로 줌링크를 보내 드려요.</p>' +
      '<label class="fc-f"><span>이름 <i>*</i></span><input name="이름" autocomplete="name" required></label>' +
      '<label class="fc-f"><span>전화번호 <i>*</i></span><input name="전화번호" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" required></label>' +
      '<label class="fc-f"><span>이메일 <i>*</i></span><input name="이메일" type="email" inputmode="email" autocomplete="email" placeholder="example@naver.com" required></label>' +
      '<div class="fc-agree">' +
      '<label><input type="checkbox" name="개인정보동의"> <b>[필수]</b> 개인정보 수집·이용에 동의합니다.</label>' +
      '<details><summary>내용 보기</summary><p>수집 항목: 이름, 전화번호, 이메일, 방문 경로 · 목적: 무료특강 안내와 초대장 발송 · 보관: 동의 철회 시 또는 수집일로부터 1년 후 파기 · 동의를 거부할 수 있으나 이 경우 특강 초대를 받을 수 없습니다.</p></details>' +
      '<label><input type="checkbox" name="안내수신동의"> <b>[필수]</b> 무료특강 일정 안내(문자·카톡·이메일) 수신에 동의합니다.</label>' +
      "</div>" +
      '<p class="fc-err" aria-live="polite"></p>' +
      '<button type="submit" class="btn btn-primary fc-go">무료특강 초대 신청하기</button>' +
      "</form>" +
      '<div class="fc-done" hidden><p class="fc-ic">🎉</p><h3>신청이 완료되었습니다!</h3><p>특강 일정이 정해지면 문자·카톡, 이메일로 줌링크를 보내 드릴게요.<br>오픈톡방에 들어오시면 소식을 가장 먼저 받을 수 있어요.</p>' +
      '<a class="btn btn-kakao" href="' + LINKS.openChat + '" target="_blank" rel="noopener">드림랩 오픈톡방 입장</a></div>' +
      "</div>";
    document.body.appendChild(box);
    var form = box.querySelector(".fc-form"), err = box.querySelector(".fc-err"), done = box.querySelector(".fc-done"), last = null, from = "";
    function open(a) { last = a; from = document.title.split(" · ")[0]; form.hidden = false; done.hidden = true; err.textContent = ""; box.classList.add("open"); document.body.style.overflow = "hidden"; if (a) setTimeout(function () { form.querySelector("input").focus(); }, 50); }
    function close() { box.classList.remove("open"); document.body.style.overflow = ""; if (last) last.focus(); }
    box.querySelector(".fc-x").addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("open")) close(); });
    /* 전화번호 입력하면 자동으로 010-0000-0000 모양으로 */
    var telIn = form.elements["전화번호"];
    telIn.addEventListener("input", function () { var d = telIn.value.replace(/[^0-9]/g, "").slice(0, 11); telIn.value = d.length < 4 ? d : d.length < 8 ? d.slice(0, 3) + "-" + d.slice(3) : d.slice(0, 3) + "-" + d.slice(3, d.length - 4) + "-" + d.slice(-4); });
    function bad(el, msg) { err.textContent = msg; el.classList.add("fc-bad"); el.focus(); }
    form.addEventListener("input", function (e) { e.target.classList && e.target.classList.remove("fc-bad"); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements, name = f["이름"].value.trim(), tel = f["전화번호"].value.replace(/[^0-9]/g, ""), mail = f["이메일"].value.trim();
      if (name.length < 2) return bad(f["이름"], "이름을 적어 주세요.");
      if (!/^01[016789][0-9]{7,8}$/.test(tel)) return bad(f["전화번호"], "휴대폰 번호를 010-0000-0000 형식으로 적어 주세요.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return bad(f["이메일"], "이메일 주소를 정확히 적어 주세요. (예: example@naver.com)");
      if (!f["개인정보동의"].checked || !f["안내수신동의"].checked) { err.textContent = "필수 동의 2가지에 체크해 주세요."; return; }
      var src = getSrc();
      var data = { "구분": "무료특강", "접수시각": new Date().toLocaleString("ko-KR"), "이름": name, "전화번호": tel.replace(/^(\d{3})(\d{3,4})(\d{4})$/, "$1-$2-$3"), "이메일": mail, "처음 유입경로": src.first, "최근 유입경로": src.last, "첫 방문일": src.firstDay, "신청페이지": from, "개인정보동의": "동의", "안내수신동의": "동의" };
      var go = form.querySelector(".fc-go"); go.disabled = true; go.textContent = "보내는 중…"; err.textContent = "";
      fetch(LINKS.inquiryEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
        .then(function () { form.reset(); form.hidden = true; done.hidden = false; try { localStorage.setItem("kaia_applied", String(Date.now())); } catch (x) {} })
        .catch(function () { err.innerHTML = '전송이 되지 않았어요. <a href="' + LINKS.freeClass + '" target="_blank" rel="noopener">신청서 페이지</a>로 신청해 주세요.'; })
        .then(function () { go.disabled = false; go.textContent = "무료특강 초대 신청하기"; });
    });
    /* 모든 '무료특강 신청' 버튼을 이 창으로 — 구글폼 주소를 버튼에서 아예 떼어 내서 폼이 같이 열리지 않게 */
    var FORM = LINKS.freeClass.split("?")[0];
    function isFree(a) { return !box.contains(a) && ((a.href || "").indexOf(FORM) === 0 || a.classList.contains("js-free") || a.id === "free-link"); }
    function tame() { document.querySelectorAll("a[href]").forEach(function (a) { if (isFree(a)) { a.setAttribute("href", "#free-apply"); a.removeAttribute("target"); a.classList.add("js-free"); } }); }
    tame(); document.addEventListener("DOMContentLoaded", tame); window.addEventListener("load", tame);
    /* 짧은 주소(SNS 링크)로 들어온 사람에게는 신청창을 먼저 띄움 (2026-12-17)
       - 하루에 한 번만 / 이 브라우저에서 이미 신청을 마쳤으면 띄우지 않음
       - dreamlabai.org 만 치고 들어온 사람(직접 방문)은 띄우지 않음 */
    if (viaCode) {
      var today = new Date().toDateString(), seen = "", applied = "";
      try { seen = localStorage.getItem("kaia_pop_day") || ""; applied = localStorage.getItem("kaia_applied") || ""; } catch (x) {}
      if (!applied && seen !== today) {
        try { localStorage.setItem("kaia_pop_day", today); } catch (x) {}
        setTimeout(function () { if (!box.classList.contains("open")) open(null); }, 1200);
      }
    }
    window.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a || !isFree(a)) return;
      e.preventDefault(); e.stopImmediatePropagation(); tame(); open(a);
    }, true);
  })();

  /* PC에서 파일을 직접 열었을 때·미리보기에서는 폴더 주소(tc/)가 열리지 않으므로 끝에 index.html을 붙여 줌 (실제 사이트에서는 짧은 주소 그대로) */
  (function () {
    if (!(location.protocol === "file:" || /claudeusercontent|claude\.ai/.test(location.hostname))) return;
    function fix() {
      document.querySelectorAll("a[href]").forEach(function (a) {
        var h = a.getAttribute("href"); if (!h || /^(#|mailto:|tel:|sms:|javascript:)/.test(h)) return;
        try { var u = new URL(a.href); } catch (e) { return; }
        if (a.href.indexOf(ROOT) !== 0 || !/\/$/.test(u.pathname)) return;
        u.pathname += "index.html"; a.href = u.href;
      });
    }
    fix(); document.addEventListener("DOMContentLoaded", fix); window.addEventListener("load", fix);
  })();

  /* 유튜브 영상: 썸네일을 누르면 페이지 안에서 바로 재생 ('유튜브에서 보기'는 새 창으로) */
  (function () {
    function ytId(u) { var m = String(u || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/); return m ? m[1] : ""; }
    function frame(id) { return '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" title="유튜브 영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'; }
    /* 썸네일 링크에서 유튜브 주소를 떼어 내고 '재생 상자'로 바꿈 → 어떤 브라우저·미리보기에서도 새 창이 뜨지 않음 */
    function tameYt() {
      document.querySelectorAll("a[href]").forEach(function (a) {
        var id = ytId(a.getAttribute("href")); if (!id || !a.querySelector("img")) return;
        a.setAttribute("data-yt", id); a.removeAttribute("href"); a.removeAttribute("target"); a.removeAttribute("rel");
        a.setAttribute("role", "button"); a.setAttribute("tabindex", "0"); a.style.cursor = "pointer";
      });
    }
    tameYt(); document.addEventListener("DOMContentLoaded", tameYt);
    function playBox(box) { if (box.classList.contains("yt-on")) return; box.classList.add("yt-embed", "yt-on"); box.innerHTML = frame(box.getAttribute("data-yt")); }
    window.addEventListener("click", function (e) {
      var box = e.target.closest && e.target.closest("[data-yt]"); if (!box) return;
      e.preventDefault(); e.stopImmediatePropagation(); playBox(box);
    }, true);
    window.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-yt]")) { e.preventDefault(); playBox(e.target); }
    }, true);
  })();

  /* 바깥 사이트로 가는 링크는 새 창으로 (홈페이지 안 이동은 그대로) — 나중에 생긴 링크까지 클릭 순간에 한 번 더 확인 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    if (/^https?:/.test(a.getAttribute("href") || a.href) && a.hostname && a.hostname !== location.hostname) { a.target = "_blank"; a.rel = "noopener"; }
  }, true);
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname && a.hostname !== location.hostname) { a.target = "_blank"; a.rel = "noopener"; }
  });

  /* 스크롤 모션: .reveal(나타나기), [data-count](숫자 세기), .on-view(보이면 .in 추가) */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(el) {
    var end = parseFloat(el.getAttribute("data-count")), suf = el.getAttribute("data-suffix") || "", t0 = null;
    if (reduce) { el.textContent = end + suf; return; }
    function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var targets = document.querySelectorAll(".reveal, [data-count], .on-view");
  if ("IntersectionObserver" in window && !reduce) {
    document.documentElement.classList.add("motion");
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.remove("pre"); el.classList.add("in");
        if (el.hasAttribute("data-count") && !el.dataset.done) { el.dataset.done = "1"; countUp(el); }
        io.unobserve(el);
      });
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" }); /* 아주 긴 블록(등록강사 명단 등)도 모바일에서 나타나도록: 윗부분이 화면에 들어오면 표시 */
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top > vh * 0.9) { if (el.classList.contains("reveal")) el.classList.add("pre"); io.observe(el); }
      else { el.classList.add("in"); }
    });
    setTimeout(function () { document.querySelectorAll(".reveal.pre").forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.remove("pre"); }); }, 3000);
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  /* 모바일 메뉴 */
  var mb = document.getElementById("menu-btn"), mn = document.getElementById("main-nav");
  /* 묶음 메뉴(협회 ▾ · 교육과정 ▾): PC에서는 마우스를 올리거나 눌러서 펼침 */
  var groups = document.querySelectorAll(".nav-group");
  function closeGroups(except) {
    groups.forEach(function (g) { if (g !== except) { g.classList.remove("open"); g.querySelector(".nav-top").setAttribute("aria-expanded", "false"); } });
  }
  groups.forEach(function (g) {
    var b = g.querySelector(".nav-top");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !g.classList.contains("open");
      closeGroups(g); g.classList.toggle("open", open); b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function () { closeGroups(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeGroups(); });
  if (mb && mn) mb.addEventListener("click", function () {
    var open = mn.classList.toggle("open");
    mb.setAttribute("aria-expanded", open ? "true" : "false");
    mb.textContent = open ? "닫기" : "메뉴";
  });
})();
