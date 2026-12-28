// 「드림랩 추천」 구글 시트 → app/data/recommended.json
// 시트 주소는 저장소에 넣지 않고 GitHub Secrets 의 REC_SHEET_CSV 로만 받는다.
//   값: 시트 CSV 내보내기 주소 1개 이상 (줄바꿈으로 구분, 탭마다 하나)
//   예: https://docs.google.com/spreadsheets/d/<시트ID>/export?format=csv&gid=<탭gid>
// 시트 공유는 "링크가 있는 모든 사용자: 뷰어" 여야 한다.
// 사용: REC_SHEET_CSV=... node scripts/collect-recommended.mjs   (또는 --file 로컬.csv 로 시험)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'app', 'data', 'recommended.json');
const MAX_CLOSED = 1500;

// 시트 1행(머리글) → 내부 키. 머리글은 아래 이름 중 하나면 된다 (띄어쓰기 무시).
const HEADERS = {
  status: ['상태', '모집상태'],
  orgType: ['기관유형', '기관종류'],
  org: ['기관명', '기관'],
  region: ['지역', '시도'],
  city: ['시군구', '시군', '세부지역'],
  category: ['과목대분류', '대분류', '분야'],
  subject: ['모집과목', '과목', '강좌명'],
  title: ['공고명', '제목'],
  deadline: ['마감일', '접수마감', '마감'],
  pay: ['강사료', '시급', '보수'],
  contract: ['계약조건', '계약', '근무조건'],
  days: ['수업요일', '요일'],
  time: ['수업시간', '시간'],
  period: ['수업기간', '기간', '운영기간'],
  method: ['접수방법', '접수', '지원방법'],
  docs: ['제출서류', '서류'],
  qualify: ['자격요건', '자격', '지원자격'],
  link: ['원문링크', '링크', '공고링크', 'url'],
  summary: ['요약', '메모', '비고'],
  key: ['중복키', '키', 'id'],
  posted: ['등록일', '게시일', '수집일']
};
const SIDO = ['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
const SIDO_LONG = { 서울특별시: '서울', 경기도: '경기', 인천광역시: '인천', 부산광역시: '부산', 대구광역시: '대구', 광주광역시: '광주', 대전광역시: '대전', 울산광역시: '울산', 세종특별자치시: '세종', 강원특별자치도: '강원', 강원도: '강원', 충청북도: '충북', 충청남도: '충남', 전북특별자치도: '전북', 전라북도: '전북', 전라남도: '전남', 경상북도: '경북', 경상남도: '경남', 제주특별자치도: '제주' };
// 앱 과목 칩 ↔ 시트 대분류 (시트에는 더 잘게 적어도 된다)
const CAT_MAP = [
  ['AI·디지털', ['ai', '인공지능', '디지털', '스마트폰', '미디어', '영상', '메타버스', '챗gpt']],
  ['코딩·SW', ['코딩', 'sw', '소프트웨어', '드론', '로봇', '과학', '수학', '메이커', '3d']],
  ['미술·공예', ['미술', '공예', '그림', '캘리', '도예', '디자인', '목공']],
  ['음악·악기', ['음악', '악기', '노래', '합창', '국악', '난타', '우쿨렐레', '피아노']],
  ['체육·댄스', ['체육', '생활체육', '스포츠', '댄스', '요가', '필라테스', '탁구', '배드민턴', '태권도', '줄넘기', '건강']],
  ['요리·베이킹', ['요리', '베이킹', '제과', '제빵', '바리스타', '쿠킹']],
  ['외국어', ['영어', '중국어', '일본어', '외국어', '한국어']],
  ['인문·독서', ['독서', '논술', '인문', '글쓰기', '역사', '철학', '심리', '토론', '연극']],
  ['자격증·취업', ['자격증', '취업', '창업', '컴퓨터', 'itq', '컴활', '직업']]
];
const ORG_MAP = [
  ['방과후', ['방과후', '학교', '늘봄', '교육지원청', '돌봄']],
  ['노인복지관', ['노인', '복지관', '시니어', '경로']],
  ['주민센터', ['주민센터', '행정복지센터', '주민자치', '자치회관', '행복자치']],
  ['도서관', ['도서관']],
  ['평생학습관', ['평생', '여성인력', '여성회관', '여성센터', '문화원', '문화센터', '시민대학', '대학부설', '학습관']]
];

function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim() !== ''));
}
const squash = s => String(s || '').replace(/\s+/g, '').toLowerCase();
function mapHeaders(head) {
  const idx = {};
  head.forEach((h, i) => {
    const k = squash(h).replace(/[()（）\[\]*]/g, '');
    for (const [key, names] of Object.entries(HEADERS)) if (idx[key] === undefined && names.some(n => squash(n) === k)) idx[key] = i;
  });
  return idx;
}
function normDate(v) {
  const s = String(v || '').trim();
  let m = s.match(/(20\d\d)\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  m = s.match(/^(\d{1,2})\s*[./월-]\s*(\d{1,2})/);
  if (m) { const now = new Date(); let y = now.getFullYear(); if (+m[1] < now.getMonth() - 5) y++; return `${y}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`; }
  if (/상시|채용\s*시|수시/.test(s)) return 'ongoing';
  return '';
}
function normRegion(v) {
  const s = String(v || '').trim();
  for (const [l, k] of Object.entries(SIDO_LONG)) if (s.startsWith(l)) return k;
  return SIDO.find(x => s.startsWith(x)) || '';
}
function pickCats(...texts) {
  const t = texts.join(' ').toLowerCase(), out = [];
  for (const [c, kws] of CAT_MAP) if (kws.some(k => t.includes(k))) out.push(c);
  return out;
}
function pickOrg(...texts) {
  const t = texts.join(' ');
  for (const [o, kws] of ORG_MAP) if (kws.some(k => t.includes(k))) return o;
  return '';
}
function safeLink(v) { const s = String(v || '').trim(); return /^https?:\/\//i.test(s) ? s : ''; }
function idOf(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return 'rc' + (h >>> 0).toString(36); }
function todayKST() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
const clip = (s, n) => { s = String(s || '').replace(/\s+\n/g, '\n').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

function rowsToItems(rows) {
  if (!rows.length) return [];
  const idx = mapHeaders(rows[0]);
  if (idx.org === undefined && idx.title === undefined && idx.subject === undefined) throw new Error('머리글에 기관명/공고명/모집과목이 없어요: ' + rows[0].join(','));
  const get = (r, k) => idx[k] === undefined ? '' : String(r[idx[k]] ?? '').trim();
  const today = todayKST();
  return rows.slice(1).map(r => {
    const org = clip(get(r, 'org'), 60), subject = clip(get(r, 'subject'), 80);
    const title = clip(get(r, 'title') || [org, subject && subject + ' 강사 모집'].filter(Boolean).join(' '), 120);
    if (!title) return null;
    const deadline = normDate(get(r, 'deadline'));
    const statusText = get(r, 'status');
    const closedByText = /종료|마감|완료|취소/.test(statusText);
    const closed = closedByText || (deadline && deadline !== 'ongoing' && deadline < today);
    const category = get(r, 'category');
    const region = normRegion(get(r, 'region')) || normRegion(org);
    const key = get(r, 'key') || squash(org + '|' + subject + '|' + deadline);
    return {
      id: idOf(key),
      _key: key,
      open: !closed,
      org, title, subject,
      region, city: clip(get(r, 'city'), 20),
      orgType: pickOrg(get(r, 'orgType'), org) || (get(r, 'orgType') ? '기타' : ''),
      orgTypeText: clip(get(r, 'orgType'), 30),
      category: clip(category, 40),
      subjects: pickCats(category, subject, title),
      deadline,
      pay: clip(get(r, 'pay'), 80),
      contract: clip(get(r, 'contract'), 300),
      days: clip(get(r, 'days'), 30),
      time: clip(get(r, 'time'), 40),
      period: clip(get(r, 'period'), 60),
      method: clip(get(r, 'method'), 200),
      docs: clip(get(r, 'docs'), 300),
      qualify: clip(get(r, 'qualify'), 300),
      link: safeLink(get(r, 'link')),
      summary: clip(get(r, 'summary'), 400),
      posted: normDate(get(r, 'posted')) || ''
    };
  }).filter(Boolean);
}

async function load() {
  const fi = process.argv.indexOf('--file');
  if (fi !== -1) return [readFileSync(process.argv[fi + 1], 'utf8')];
  const urls = String(process.env.REC_SHEET_CSV || '').split(/\s+/).filter(u => /^https:\/\//.test(u));
  if (!urls.length) { console.log('REC_SHEET_CSV 없음: 추천 시트 건너뜀'); process.exit(0); }
  const out = [];
  for (const u of urls) {
    const res = await fetch(u, { redirect: 'follow' });
    const text = await res.text();
    if (!res.ok || /^\s*<(!doctype|html)/i.test(text)) throw new Error('시트를 CSV로 못 읽었어요 (공유를 "링크가 있는 모든 사용자"로 했는지 확인): HTTP ' + res.status);
    out.push(text);
  }
  return out;
}

const texts = await load();
const seen = new Map();
for (const t of texts) for (const it of rowsToItems(parseCSV(t))) {
  const prev = seen.get(it._key);
  // 같은 공고가 두 탭(모집중/모집종료)에 있으면 '종료' 쪽을 믿는다
  if (!prev || (prev.open && !it.open)) seen.set(it._key, it);
}
const today = todayKST();
let items = [...seen.values()].map(({ _key, ...x }) => x);
const open = items.filter(x => x.open).sort((a, b) => (a.deadline === 'ongoing') - (b.deadline === 'ongoing') || (a.deadline || '9999').localeCompare(b.deadline || '9999'));
const closed = items.filter(x => !x.open).sort((a, b) => (b.deadline || '').localeCompare(a.deadline || '')).slice(0, MAX_CLOSED);
const out = { updated: new Date().toISOString(), today, openCount: open.length, closedCount: closed.length, items: [...open, ...closed] };
console.log(`추천 공고: 모집중 ${open.length}, 모집종료 ${closed.length}`);
if (process.argv.includes('--dry')) { console.log(JSON.stringify(out.items.slice(0, 3), null, 1)); process.exit(0); }
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(out) + '\n');
