/** 채용공고 페이지 콘텐츠 — 출처: 채용 홈페이지 내용 구성2.docx, 참고 사이트 필터 구성 */

export const processSteps = [
  '지원서 접수',
  '서류 전형',
  '실무진 면접(1차)',
  '임원 면접(2차)',
  '처우 협의 및 채용 검진',
  '최종 합격',
] as const;

export const notices = [
  '상기 채용절차는 채용 공고별로 상이할 수 있습니다.',
  '지원서에 기재하신 내용이 사실과 다를 경우, 채용이 취소될 수 있습니다.',
  '장애인 및 국가보훈대상자는 지원시 관련법에 의거하여 우대합니다.',
] as const;

/* ---------- 채용 공고 데이터 ---------- */

export const jobCategories = ['영업직군', '관리직군'] as const;
export const employmentTypes = ['정규직', '계약직', '인턴'] as const;
export const careerLevels = ['신입', '경력', '경력무관'] as const;

export interface Posting {
  /** URL-safe 고유 ID (영문 소문자·숫자·하이픈) */
  id: string;
  title: string;
  category: (typeof jobCategories)[number];
  /** 부문/본부명 (예: 채권부문) */
  department: string;
  employment: (typeof employmentTypes)[number];
  career: (typeof careerLevels)[number];
  /** YYYY-MM-DD, 미지정 시 '채용 시 마감' */
  deadline?: string;
  /** 지원 링크 (https만 허용, 그 외는 이메일 지원으로 대체) */
  applyUrl?: string;
  summary?: string;
}

/**
 * 진행 중인 채용 공고.
 * 공고 추가 방법: 아래 배열에 Posting 객체를 추가하고 배포하면 됩니다.
 * 마감일이 지난 공고는 빌드 시 자동으로 '마감' 처리되어 목록 하단에 표시됩니다.
 * (현재 참고 사이트 기준 진행 중인 공고 없음)
 */
export const postings: readonly Posting[] = [];
