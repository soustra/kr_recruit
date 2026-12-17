/** 사이트 전역 정보 — 회사 정보·내비게이션·연락처는 이 파일에서만 관리합니다. */

export const company = {
  nameKo: 'KR투자증권',
  nameLegal: '케이알투자증권',
  nameEn: 'KR Investment & Securities Co., Ltd.',
  postcode: '07327',
  address: '서울특별시 영등포구 여의나루로 57, 14층',
  addressDetail: '(여의도동, 신송센터빌딩)',
  recruitEmail: 'recruit@krsec.co.kr',
  recruitPhone: '02-2168-7488',
  recruitContact: '경영지원본부 인사 담당자',
  homepage: 'https://www.krsec.co.kr',
  /** 지도 표시·검색용 주소 */
  mapQuery: '서울특별시 영등포구 여의나루로 57',
  /** 지도 서비스 바로가기 (주소 검색 링크 — 외부 지도 스크립트를 로드하지 않음) */
  mapLinks: [
    { label: '네이버 지도', href: 'https://map.naver.com/p/search/' + encodeURIComponent('서울특별시 영등포구 여의나루로 57') },
    { label: '카카오맵', href: 'https://map.kakao.com/?q=' + encodeURIComponent('서울특별시 영등포구 여의나루로 57') },
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const nav: readonly NavItem[] = [
  { label: '회사 소개', href: '/' },
  { label: '직무 소개', href: '/jobs/' },
  { label: '채용 공고', href: '/recruit/' },
  { label: '자주 묻는 질문', href: '/faq/' },
];

export const siteMeta = {
  title: 'KR투자증권 인재채용',
  description:
    'KR투자증권과 함께 성장할 인재를 찾습니다. 채권·IB 특화 금융투자회사 KR투자증권의 회사 소개, 직무 소개, 채용 공고, 자주 묻는 질문을 확인하세요.',
} as const;

/** 사이트 내부 경로에 배포 base 경로(예: GitHub Pages의 /kr_recruit/)를 붙임 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** 외부 링크로 허용하는 URL인지 검사 (https만 허용) — 데이터 파일 오입력 방어 */
export function safeExternalUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}
