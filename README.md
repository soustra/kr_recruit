# KR투자증권 인재채용 홈페이지 V2

Astro 기반 정적 채용 사이트입니다. 설계 상세는 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)를 참고하세요.

## 실행
```bash
npm ci
npm run dev       # 개발 서버 (CSP는 빌드 결과에서만 적용됨)
npm run build     # 타입 검사 + 정적 빌드 → dist/
npm run preview   # 빌드 결과 미리보기
npm run preview:local  # 웹서버 없이 파일로 열어보는 사본 → preview/ (index.html 더블클릭)
```
배포 도메인은 환경변수 `SITE_URL`로 지정합니다 (기본값 `https://recruit.krsec.co.kr`, canonical/OG URL에 사용).

## 콘텐츠 수정
| 내용 | 파일 |
|---|---|
| 회사 정보·메뉴·연락처 | `src/data/site.ts` |
| 회사 소개 | `src/data/company.ts` |
| 직무 소개 | `src/data/jobs.ts` |
| 채용 공고·프로세스·주의사항 | `src/data/recruit.ts` |
| 자주 묻는 질문 | `src/data/faq.ts` |
| 색상 팔레트 | `src/styles/tokens.css` |

### 채용 공고 추가 예시 (`src/data/recruit.ts`)
```ts
export const postings: readonly Posting[] = [
  {
    id: 'bond-sales-2027',
    title: '채권부문 영업 경력직 채용',
    category: '영업직군',
    department: '채권부문',
    employment: '정규직',
    career: '경력',
    deadline: '2027-01-31',
    applyUrl: 'https://...',   // https만 허용, 없으면 이메일 지원 버튼
    summary: '채권 중개 및 운용 경력 3년 이상',
  },
];
```

## 배포 및 보안 헤더
- `public/_headers`: Cloudflare Pages / Netlify에서 자동 적용 (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, frame-ancestors).
- 스크립트·스타일 CSP는 빌드 시 각 HTML `<meta>`에 SHA-256 해시로 생성됩니다.
- Nginx 등 다른 서버를 사용할 경우 `_headers`와 동일한 헤더를 서버 설정에 추가하세요:
```nginx
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header Content-Security-Policy "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" always;
```

## 확인 필요 사항
- 색상 팔레트: 회사 홈페이지 캡처 기준 적용 완료 (네이비 #0A2240, 블루 #0056B8)
- 로고: 공식 로고 적용 완료 (원본 PNG를 SVG로 변환, `src/assets/brand/`)
- 개인정보처리방침: `/privacy/`에 회사 공식 문안 게재
- 이미지: 문서 제공 이미지 2종 사용 중. 고해상도 원본/라이선스 확인
