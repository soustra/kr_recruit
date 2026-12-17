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

## 오시는 길 지도
- 기본은 구글 지도 임베드입니다. API 키가 필요 없고, CSP는 `frame-src https://www.google.com`만 허용합니다.
- **네이버 지도로 바꾸려면**
  1. [NAVER Cloud Platform](https://www.ncloud.com) 콘솔 → Services → Application Services → **Maps** → Application 등록
  2. API 선택: **Dynamic Map**, **Geocoding** 체크
  3. Web 서비스 URL에 실제 배포 도메인(예: `https://recruit.krsec.co.kr`)을 등록
  4. 발급된 **Client ID**를 빌드 환경변수로 지정: `PUBLIC_NAVER_MAP_KEY_ID=발급값 npm run build`
     (Client ID는 공개 식별자이며 등록된 도메인에서만 동작합니다. Client Secret은 사용하지 않습니다.)
  - 키를 지정하면 네이버 도메인이 CSP에 자동으로 추가되고, 네이버 지도 로드에 실패하면 구글 지도가 그대로 표시됩니다.

## GitHub Pages 배포
`main` 브랜치에 푸시하면 `.github/workflows/deploy-pages.yml`이 자동으로 빌드·배포합니다.
- 주소: https://soustra.github.io/kr_recruit/
- 최초 1회 설정: 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**
- GitHub Pages는 `public/_headers`의 보안 헤더를 적용하지 않습니다(HTTPS는 기본 적용). 각 페이지의 CSP `<meta>`는 그대로 동작합니다.
  보안 헤더까지 적용하려면 Cloudflare Pages·Netlify 또는 자체 서버(README의 Nginx 예시)로 배포하세요.
