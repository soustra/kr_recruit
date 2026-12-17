# KR투자증권 인재채용 홈페이지 V2 — 설계 문서

## 1. 기술 스택
| 영역 | 선택 | 이유 |
|---|---|---|
| 프레임워크 | Astro 7 (정적 사이트 생성) | 기본 JS 0KB, 빠른 로딩, 서버 런타임이 없어 공격 표면 최소 |
| 언어 | TypeScript (strictest) | 콘텐츠 데이터 타입 검증 |
| 스타일 | 순수 CSS + 디자인 토큰 (`src/styles/tokens.css`) + 컴포넌트 scoped CSS | 외부 CSS 프레임워크 의존 없음, 색상 교체 용이 |
| 폰트 | Pretendard Variable (npm, 자가 호스팅·서브셋) | 외부 폰트 CDN 미사용 → CSP `font-src 'self'` |
| 이미지 | `astro:assets` (WebP 변환, 반응형 srcset, lazy) | 성능 |
| 애니메이션 | CSS scroll-driven animation | JS 불필요, `prefers-reduced-motion` 존중 |

## 2. 정보 구조 (IA)
| 경로 | 페이지 | 섹션 |
|---|---|---|
| `/` | 회사 소개 | 메인 배너 → 회사 소개(Vision) → 인재상(FIT) → 복리후생 → 오시는 길 → 엔딩 배너 |
| `/jobs/` | 직무 소개 | 상단 배너 → 영업직군(4개 부문) → 관리직군(5개 본부) |
| `/recruit/` | 채용 공고 | 상단 배너 → 공고 목록(직군·고용형태·경력 필터) → 채용 프로세스(6단계) → 주의사항 → 채용 문의 |
| `/faq/` | 자주 묻는 질문 | 상단 배너 → 카테고리 탭 → 아코디언(지원서 작성/채용 과정/기타 문의) |
| `/privacy/` | 개인정보처리방침 | 공식 문안 게재 영역 |
| `/404` | 오류 페이지 | |

## 3. 콘텐츠 관리
모든 문구는 `src/data/*.ts`에 있으며, 페이지 컴포넌트는 데이터를 렌더링만 합니다.
- `site.ts` 회사 정보·메뉴·연락처
- `company.ts` 회사 소개 페이지
- `jobs.ts` 직무 소개
- `recruit.ts` 채용 프로세스·주의사항·**채용 공고 목록(`postings`)**
- `faq.ts` 자주 묻는 질문

채용 공고 추가: `src/data/recruit.ts`의 `postings` 배열에 항목 추가 후 배포.

## 4. 보안 설계
- **CSP**: Astro `security.csp`로 페이지마다 스크립트/스타일 SHA-256 해시 기반 `<meta>` CSP 생성.
  `'unsafe-inline'`·`'unsafe-eval'` 없음, 외부 도메인 리소스 없음, `frame-src 'none'`, `object-src 'none'`.
- **보안 헤더** (`public/_headers`): HSTS(preload), `X-Frame-Options: DENY` + `frame-ancestors 'none'`,
  `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
- **입력값 처리**: 사용자 입력 폼 없음(지원은 외부 채용 시스템/이메일). 필터는 고정 값 목록만 허용하고
  DOM 갱신은 `textContent`/`hidden` 속성만 사용(`innerHTML` 금지). URL 쿼리 파라미터는 허용 목록과 대조 후 반영.
- **외부 링크**: `https:`만 허용(`safeExternalUrl`), `rel="noopener noreferrer"`.
- **지도**: 외부 지도 SDK(API 키 필요, 서드파티 스크립트) 대신 네이버/카카오 지도 검색 링크 제공.
- **비밀값 없음**: 저장소에 API 키·토큰 없음.

## 5. 접근성 (KWCAG 2.2 / WCAG 2.2 AA 목표)
- 본문 바로가기, 시맨틱 랜드마크, 페이지당 h1 1개, 계층적 제목
- 색 대비 4.5:1 이상(토큰 주석 참고), 포커스 링 표시
- 모바일 메뉴: `aria-expanded`, ESC 닫기
- FAQ: 네이티브 `<details>/<summary>` (키보드·스크린리더 기본 지원)
- 장식 이미지/아이콘 `aria-hidden`, 의미 이미지 대체 텍스트
- `prefers-reduced-motion` 시 애니메이션 제거

## 6. 반응형
모바일 우선. 주요 분기점 `≤860px`(모바일 메뉴), 그리드는 `auto-fit/minmax`로 유연 배치.

## 7. 개발 규칙 (CSP 호환)
- 마크업에 `style="..."` 속성, `define:vars`, `is:inline` 스크립트 사용 금지 (CSP에서 차단됨)
- 클라이언트 스크립트는 컴포넌트의 일반 `<script>`(번들 처리)로만 작성
- 색상·간격은 `tokens.css`의 CSS 변수만 사용
