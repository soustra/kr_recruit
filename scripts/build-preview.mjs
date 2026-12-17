/**
 * 로컬 미리보기용 사본 생성 (dist → preview/)
 * 웹서버 없이 index.html을 더블클릭(file://)해서 볼 수 있도록:
 *  - 절대경로(/...)를 상대경로로, 폴더 링크를 .../index.html로 변경
 *  - file://에서는 'self' 출처가 성립하지 않으므로 CSP <meta>를 제거 (미리보기 전용, 실제 배포본은 dist/ 사용)
 *  - file://에서 차단되는 type="module"을 일반 defer 스크립트로 변경 (파일별 즉시실행 함수로 감쌈)
 * 사용: npm run build && node scripts/build-preview.mjs
 */
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SRC = 'dist';
const OUT = 'preview';

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
rmSync(join(OUT, '_headers'), { force: true });

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const toLocal = (prefix, url) => {
  const [path, hash = ''] = url.split('#');
  let target = path.replace(/^\//, '');
  if (target === '' || target.endsWith('/')) target += 'index.html';
  return prefix + target + (hash ? `#${hash}` : '');
};

for (const file of walk(OUT)) {
  if (file.endsWith('.html')) {
    const depth = relative(OUT, file).split(sep).length - 1;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);
    let html = readFileSync(file, 'utf8');
    html = html.replace(/<meta http-equiv="content-security-policy"[^>]*>/i, '');
    html = html.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attr, url) => `${attr}="${toLocal(prefix, url)}"`);
    html = html.replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${prefix}`)}"`);
    html = html.replace(/<script type="module" src=/g, '<script defer src=');
    writeFileSync(file, html);
  } else if (file.endsWith('.js')) {
    // 일반 스크립트는 전역 스코프를 공유하므로 파일별로 감싸 변수 충돌 방지
    writeFileSync(file, `(()=>{${readFileSync(file, 'utf8')}\n})();`);
  } else if (file.endsWith('.css')) {
    const css = readFileSync(file, 'utf8').replace(/url\(\/_astro\//g, 'url(./');
    writeFileSync(file, css);
  }
}

writeFileSync(
  join(OUT, '열어보기.txt'),
  [
    'KR투자증권 인재채용 홈페이지 V2 — 미리보기',
    '',
    '1. 이 폴더의 index.html 파일을 더블클릭하면 브라우저(크롬·엣지 권장)에서 첫 화면이 열립니다.',
    '2. 상단 메뉴로 회사 소개 / 직무 소개 / 채용 공고 / 자주 묻는 질문 페이지를 이동할 수 있습니다.',
    '',
    '※ 이 사본은 PC에서 바로 보기 위한 미리보기 전용입니다.',
    '   실제 서버에 올릴 때는 "배포용" 압축파일을 사용하세요. (보안 헤더·CSP 포함)',
    '※ 브라우저 정책상 파일로 열면 웹폰트가 적용되지 않아 글꼴이 PC 기본 글꼴로 보일 수 있습니다.',
    '',
  ].join('\r\n'),
);
console.log('preview/ 생성 완료');
