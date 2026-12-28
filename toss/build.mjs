// 토스(앱인토스) 전용 빌드: ../app 를 토스 심사 기준에 맞게 바꿔 dist/ 에 만든다.
// 사용: node build.mjs  →  npx ait build (또는 npm run build) 로 .ait 생성
// 바꾸는 것: 채널 toss 고정 · 비밀번호 팝업/초대 카드 스크립트 제거 · 자체 로고 바·외부 링크(협회·오픈톡방·푸터) 제거
//           다크 모드 CSS 제거(라이트 모드 전용) · PWA manifest/서비스워커 제거
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, '..', 'app');
const out = path.join(here, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

let html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
const must = (re, label) => { if (!re.test(html)) throw new Error('build: pattern not found: ' + label); html = html.replace(re, ''); };

html = html.replace('<script src="channel.js?v=2"></script>', '<script>window.IH_CHANNEL = \'toss\';</script>\n<script src="channel.js?v=2"></script>');
if (!html.includes("window.IH_CHANNEL = 'toss'")) throw new Error('build: channel hook not found');
must(/<script src="gate\.js\?v=\d+"><\/script>\n?/, 'gate.js');
must(/<script src="invite\.js\?v=\d+" defer><\/script>\n?/, 'invite.js');
must(/<link rel="manifest"[^>]*>\n?/, 'manifest');
html = html.replace(/<meta name="theme-color" content="#101114" media="\(prefers-color-scheme: dark\)">\n?/, '');
html = html.replace(/<meta name="apple-[^>]*>\n?/g, '').replace(/<link rel="apple-touch-icon"[^>]*>\n?/g, '');
must(/<a class="top-brandbar"[\s\S]*?<\/a>\n?/, 'top-brandbar');
must(/<a class="brand-card"[\s\S]*?<\/a>\n?/g, 'brand-card');
must(/<footer class="site-foot">[\s\S]*?<\/footer>\n?/, 'site-foot');
html = html.replace(/<div data-invite><\/div>\n?/g, '');
html = html.replace(/<meta property="og:[^>]*>\n?/g, '').replace(/<meta name="twitter:[^>]*>\n?/g, '');

// 라이트 모드 전용: @media (prefers-color-scheme: dark) { ... } 블록 제거 (중괄호 짝 맞춤)
let removed = 0;
for (;;) {
  const i = html.indexOf('@media (prefers-color-scheme: dark)');
  if (i < 0) break;
  const open = html.indexOf('{', i);
  let depth = 0, j = open;
  for (; j < html.length; j++) {
    if (html[j] === '{') depth++;
    else if (html[j] === '}') { depth--; if (depth === 0) break; }
  }
  html = html.slice(0, i) + html.slice(j + 1);
  removed++;
}
html = html.replace('<meta name="color-scheme" content="light dark">', '<meta name="color-scheme" content="light">');

const ext = (html.match(/https?:\/\/[^\s"'<>)]+/g) || []).filter(u => !/^https?:\/\/(www\.w3\.org)\//.test(u));
fs.writeFileSync(path.join(out, 'index.html'), html);
for (const f of ['channel.js', 'credits.js', 'dreamlab-logo.png']) fs.copyFileSync(path.join(src, f), path.join(out, f));
fs.mkdirSync(path.join(out, 'data'), { recursive: true });
for (const f of ['live-jobs.json', 'recommended.json']) fs.copyFileSync(path.join(src, 'data', f), path.join(out, 'data', f));
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
fs.copyFileSync(path.join(src, 'icons', 'icon-192.png'), path.join(out, 'icons', 'icon-192.png'));
console.log(`toss dist ready: dark blocks removed ${removed}, remaining http(s) strings in html: ${ext.length}`);
for (const u of [...new Set(ext)]) console.log('  ' + u);
