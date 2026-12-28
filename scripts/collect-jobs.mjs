// 강사 모집 공고 자동 수집기 (매일 GitHub Actions에서 실행)
// 뉴스 RSS에서 "강사 모집" 기사 제목·링크·날짜만 모아 app/data/live-jobs.json 으로 저장한다.
// 기사 본문은 가져오지 않는다. 앱은 제목과 출처를 보여 주고 원문 링크로 보낸다.
// 사용: node scripts/collect-jobs.mjs [--dry]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'app', 'data', 'live-jobs.json');
const KEEP_DAYS = 45;
const MAX_ITEMS = 400;
const DRY = process.argv.includes('--dry');

const SIDO = ['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
const QUERIES = [
  '강사 모집', '강사 공개 모집', '강사 공개모집', '강사 채용 공고', '강사 공모',
  '방과후 강사 모집', '방과후학교 강사 모집', '평생학습 강사 모집', '평생교육 강사 모집',
  '도서관 강사 모집', '복지관 강사 모집', '주민자치 강사 모집', '문화센터 강사 모집',
  '문화원 강사 모집', '시민대학 강사 모집', '노인대학 강사 모집', '청소년 강사 모집',
  'AI 강사 모집', '디지털 강사 모집', '코딩 강사 모집',
  ...SIDO.map(s => s + ' 강사 모집')
];

// 시도 판별용 이름 (긴 이름 먼저)
const SIDO_NAMES = {
  서울: ['서울특별시', '서울시', '서울'], 부산: ['부산광역시', '부산시', '부산'], 대구: ['대구광역시', '대구시', '대구'],
  인천: ['인천광역시', '인천시', '인천'], 광주: ['광주광역시'], 대전: ['대전광역시', '대전시', '대전'],
  울산: ['울산광역시', '울산시', '울산'], 세종: ['세종특별자치시', '세종시', '세종'],
  경기: ['경기도', '경기'], 강원: ['강원특별자치도', '강원도', '강원'], 충북: ['충청북도', '충북'], 충남: ['충청남도', '충남'],
  전북: ['전북특별자치도', '전라북도', '전북'], 전남: ['전라남도', '전남'], 경북: ['경상북도', '경북'], 경남: ['경상남도', '경남'],
  제주: ['제주특별자치도', '제주도', '제주', '서귀포']
};
// 시·군 → 시도 (같은 이름이 여러 곳에 있는 구 이름은 넣지 않는다)
const CITY_SIDO = {
  경기: '수원 고양 용인 성남 화성 부천 남양주 안산 평택 안양 시흥 파주 김포 의정부 하남 광명 군포 양주 오산 이천 안성 구리 의왕 포천 양평 여주 동두천 과천 가평 연천 분당 일산',
  강원: '춘천 원주 강릉 동해 태백 속초 삼척 홍천 횡성 영월 평창 정선 철원 화천 양구 인제 고성군 양양',
  충북: '청주 충주 제천 보은 옥천 영동 증평 진천 괴산 음성 단양',
  충남: '천안 공주 보령 아산 서산 논산 계룡 당진 금산 부여 서천 청양 홍성 예산 태안',
  전북: '전주 군산 익산 정읍 남원 김제 완주 진안 무주 장수 임실 순창 고창 부안',
  전남: '목포 여수 순천 나주 광양 담양 곡성 구례 고흥 보성 화순 장흥 강진 해남 영암 무안 함평 영광 장성 완도 진도 신안',
  경북: '포항 경주 김천 안동 구미 영주 영천 상주 문경 경산 의성 청송 영양 영덕 청도 고령 성주 칠곡 예천 봉화 울진 울릉',
  경남: '창원 진주 통영 사천 김해 밀양 거제 양산 의령 함안 창녕 남해 하동 산청 함양 거창 합천 마산',
  서울: '강남구 강동구 강북구 강서구 관악구 광진구 구로구 금천구 노원구 도봉구 동대문구 동작구 마포구 서대문구 서초구 성동구 성북구 송파구 양천구 영등포구 용산구 은평구 종로구 중랑구',
  부산: '해운대 부산진구 동래구 금정구 기장 사하구 사상구 수영구 연제구 영도구',
  대구: '수성구 달서구 달성군 군위',
  인천: '연수구 남동구 부평구 계양구 미추홀구 강화군 옹진군 영종 검단',
  광주: '광산구',
  대전: '유성구 대덕구',
  울산: '울주군'
};
const CITY_LIST = [];
for (const [sido, names] of Object.entries(CITY_SIDO)) for (const n of names.split(' ')) CITY_LIST.push([n, sido]);
CITY_LIST.sort((a, b) => b[0].length - a[0].length);
const GG_CITIES = '수원시 고양시 용인시 성남시 화성시 부천시 남양주시 안산시 평택시 안양시 시흥시 파주시 김포시 의정부시 광주시 하남시 광명시 군포시 양주시 오산시 이천시 안성시 구리시 의왕시 포천시 양평군 여주시 동두천시 과천시 가평군 연천군'.split(' ');

const SUBJECT_KW = {
  'AI·디지털': ['AI', '인공지능', '디지털', '스마트폰', '키오스크', '챗GPT', '생성형', '메타버스', '미디어', '유튜브', '영상'],
  '코딩·SW': ['코딩', '소프트웨어', 'SW', '로봇', '드론', '프로그래밍', '3D프린팅', '메이커'],
  '미술·공예': ['미술', '공예', '그림', '수채화', '드로잉', '캘리', '도예', '서예', '민화', '아트', '디자인', '목공'],
  '음악·악기': ['음악', '악기', '노래', '합창', '기타', '우쿨렐레', '피아노', '난타', '국악', '바이올린', '오카리나', '드럼'],
  '체육·댄스': ['체육', '댄스', '요가', '필라테스', '탁구', '배드민턴', '수영', '태권도', '줄넘기', '스포츠', '운동', '체조', '골프', '축구', '방송댄스', '라인댄스', '건강'],
  '요리·베이킹': ['요리', '베이킹', '제과', '제빵', '쿠킹', '바리스타', '커피', '떡'],
  '외국어': ['영어', '중국어', '일본어', '외국어', '한국어', '스페인어', '프랑스어', '독일어', '베트남어'],
  '인문·독서': ['독서', '인문', '글쓰기', '논술', '역사', '철학', '문학', '심리', '하브루타', '연극', '토론'],
  '자격증·취업': ['자격증', '취업', '창업', '컴퓨터활용', 'ITQ', '컴활', '직업', '재취업']
};
const ORG_KW = [
  ['방과후', ['방과후', '늘봄', '초등학교', '중학교', '고등학교', '교육지원청', '돌봄']],
  ['노인복지관', ['노인복지관', '복지관', '노인대학', '경로당', '시니어']],
  ['주민센터', ['주민센터', '행정복지센터', '주민자치', '자치회관']],
  ['도서관', ['도서관']],
  ['평생학습관', ['평생학습', '평생교육', '시민대학', '문화원', '문화재단', '문화센터', '학습관', '배움터', '가족센터']]
];

const EXCLUDE = ['합격자', '결과 공고', '결과공고', '최종', '사내강사', '설계사', '양성과정', '교육생', '수강생', '참여자 모집', '참가자 모집', '체포', '논란', '갑질', '성희롱', '폭행', '경찰', '불법', '학원강사', '일타', '기간제', '계약제', '교원', '교사'];
const MUST = [/강사/];
const RECRUIT = /(모집|채용|공모|선발|구합니다|찾습니다|공개 ?모집)/;

function decode(s) {
  return s.replace(/<!\[CDATA\[(.*?)\]\]>/gs, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&').trim();
}
function tag(item, name) {
  const m = item.match(new RegExp('<' + name + '[^>]*>([\\s\\S]*?)</' + name + '>'));
  return m ? decode(m[1]) : '';
}
function detectRegion(t) {
  for (const [sido, names] of Object.entries(SIDO_NAMES)) for (const n of names) if (t.includes(n)) {
    if (sido === '광주' || n !== '광주') return sido;
  }
  for (const [n, sido] of CITY_LIST) if (t.includes(n)) return sido;
  if (/광주/.test(t) && !/경기\s*광주|광주시청|광주시 /.test(t)) return '광주';
  if (/광주시/.test(t)) return '경기';
  return '';
}
function detectCity(t, region) {
  if (region !== '경기') return '';
  for (const c of GG_CITIES) {
    const stem = c.replace(/[시군]$/, '');
    if (t.includes(c) || t.includes(stem)) return c;
  }
  if (t.includes('분당')) return '성남시';
  if (t.includes('일산')) return '고양시';
  return '';
}
function detectSubjects(t) {
  const out = [];
  for (const [s, kws] of Object.entries(SUBJECT_KW)) if (kws.some(k => t.includes(k))) out.push(s);
  return out;
}
function detectOrg(t) {
  for (const [o, kws] of ORG_KW) if (kws.some(k => t.includes(k))) return o;
  return '';
}
function norm(t) { return t.replace(/\s+/g, '').replace(/[‘’'"“”·,.…\-–—()[\]<>「」『』]/g, '').toLowerCase(); }
function idOf(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 'lv' + (h >>> 0).toString(36);
}

async function fetchQuery(q, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try { return await fetchOnce(q); }
    catch (e) { if (i === tries - 1 || !/429|5\d\d/.test(e.message)) throw e; await sleep(8000 * (i + 1)); }
  }
}
async function fetchOnce(q) {
  const url = 'https://news.google.com/rss/search?q=' + encodeURIComponent(q) + '&hl=ko&gl=KR&ceid=KR:ko';
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; dreamlab-jobs/1.0; +https://dreamlabai.org/)' } });
  if (!res.ok) throw new Error(q + ' HTTP ' + res.status);
  const xml = await res.text();
  if (!xml.includes('<rss')) throw new Error(q + ' not rss');
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => m[1]);
}

function parseItem(raw, now) {
  let title = tag(raw, 'title');
  const source = tag(raw, 'source');
  if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3)).trim();
  const link = tag(raw, 'link');
  const date = new Date(tag(raw, 'pubDate'));
  if (!title || !link || isNaN(date)) return null;
  if (now - date > KEEP_DAYS * 864e5) return null;
  if (!MUST.every(r => r.test(title)) || !RECRUIT.test(title)) return null;
  if (EXCLUDE.some(x => title.includes(x))) return null;
  // 지난해 이전 연도가 박힌 공고(예: 2023학년도)는 버린다
  const thisYear = new Date(now).getFullYear();
  const years = [...title.matchAll(/(20\d\d)\s*(학년도|년)/g)].map(m => +m[1]);
  if (years.length && Math.max(...years) < thisYear) return null;
  const region = detectRegion(title);
  return {
    id: idOf(norm(title)),
    title, source, link,
    date: date.toISOString().slice(0, 10),
    region, city: detectCity(title, region),
    subjects: detectSubjects(title),
    orgType: detectOrg(title)
  };
}

const now = Date.now();
const seen = new Map();
let ok = 0, fail = 0;
for (const q of QUERIES) {
  try {
    const items = await fetchQuery(q);
    ok++;
    for (const raw of items) {
      const it = parseItem(raw, now);
      if (!it) continue;
      const key = norm(it.title).slice(0, 24);
      const prev = seen.get(key);
      if (!prev || prev.date < it.date) seen.set(key, it);
    }
  } catch (e) {
    fail++;
    console.error('skip:', e.message);
  }
  await sleep(1500 + Math.random() * 1000);
}
if (!ok) { console.error('모든 요청 실패, 기존 파일 유지'); process.exit(1); }

// 기존 파일과 합치기 (며칠 사이 RSS에서 빠진 공고도 보존)
let old = [];
if (existsSync(OUT)) { try { old = JSON.parse(readFileSync(OUT, 'utf8')).items || []; } catch {} }
for (const it of old) {
  if (now - new Date(it.date) > KEEP_DAYS * 864e5) continue;
  const key = norm(it.title).slice(0, 24);
  if (!seen.has(key)) seen.set(key, it);
}
// 같은 공고를 여러 언론사가 쓴 경우 하나로 합친다 (같은 지역, 10일 이내, 제목 글자쌍 유사도)
function grams(t) { const n = norm(t).replace(/20\d\d(학년도|년)?/g, '').replace(/강사|모집|공개|채용|공고|프로그램|평생학습/g, ''); const g = new Set(); for (let i = 0; i < n.length - 1; i++) g.add(n.slice(i, i + 2)); return g; }
function sim(a, b) { let x = 0; for (const g of a) if (b.has(g)) x++; return x / Math.max(1, Math.min(a.size, b.size)); }
const merged = [];
for (const it of [...seen.values()].sort((a, b) => b.date.localeCompare(a.date))) {
  const g = grams(it.title);
  const dup = merged.find(m => (!m.region || !it.region || m.region === it.region) && Math.abs(new Date(m.date) - new Date(it.date)) <= 10 * 864e5 && sim(m._g, g) >= 0.5);
  if (dup) {
    dup.n = (dup.n || 1) + 1;
    for (const s of it.subjects) if (!dup.subjects.includes(s)) dup.subjects.push(s);
    if (!dup.orgType && it.orgType) dup.orgType = it.orgType;
    if (!dup.city && it.city) dup.city = it.city;
    if (!dup.region && it.region) dup.region = it.region;
    continue;
  }
  merged.push({ ...it, _g: g });
}
for (const m of merged) delete m._g;
const items = merged.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)).slice(0, MAX_ITEMS);
const out = {
  updated: new Date().toISOString(),
  source: '뉴스 검색 RSS (제목·출처·링크만 수집)',
  count: items.length,
  items
};
console.log(`queries ok ${ok} / fail ${fail}, items ${items.length}`);
const byRegion = {};
for (const it of items) byRegion[it.region || '미상'] = (byRegion[it.region || '미상'] || 0) + 1;
console.log(JSON.stringify(byRegion));
if (DRY) { for (const it of items.slice(0, 40)) console.log(it.date, it.region || '-', it.city || '', it.orgType || '-', it.subjects.join('/') || '-', '|', it.title); }
else {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 0) + '\n');
}
