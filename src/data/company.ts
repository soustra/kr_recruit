/** 회사 소개(메인) 페이지 콘텐츠 — 출처: 채용 홈페이지 내용 구성2.docx */

export const hero = {
  titleLines: ['KR투자증권과 함께 성장할', '인재를 찾습니다.'],
  subtitleLines: ['KR투자증권은 창의적인 사고와 깊은 전문성으로', '고객에게 특별한 가치를 전하는 인재와 함께합니다.'],
  cta: { label: '채용공고 바로가기', href: '/recruit/' },
} as const;

export const about = {
  vision: '고객에게 최고의 전문가로 신뢰받는 채권 · IB 특화 금융투자회사',
  /** 화면 표시용 줄 나눔 */
  visionLines: ['고객에게 최고의 전문가로 신뢰받는', '채권 · IB 특화 금융투자회사'],
  body: [
    '케이알투자증권의 기본 이념은 신뢰와 존중입니다.',
    '고객과의 신뢰, 동료 간의 존중을 바탕으로 채권금융, 투자은행(IB), 자기자본투자(PI)를 중심으로 자본시장에서 전문성을 쌓아가고 있습니다.',
    '스스로 성장하고, 그 성장이 고객의 가치로 이어지는 곳에서 함께하세요.',
  ],
  /** 핵심 사업 영역 (본문에서 언급된 3개 축) */
  pillars: [
    { title: '채권금융', en: 'Fixed Income' },
    { title: '투자은행', en: 'Investment Banking' },
    { title: '자기자본투자', en: 'Principal Investment' },
  ],
  values: ['신뢰', '존중'],
} as const;

export const talent = {
  heading: '우리가 함께하고 싶은 사람은 FIT한 사람입니다.',
  subheading: '두려움 없이 나아가고, 새롭게 생각하며, 함께 성장하는 사람',
  items: [
    { letter: 'F', en: 'Fearless', ko: '도전', lines: ['실패를 두려워하지 않고 먼저 움직여,', '새로운 기회를 직접 엽니다.'] },
    { letter: 'I', en: 'Innovative', ko: '혁신', lines: ['익숙한 방식에 질문을 던지고,', '다른 관점으로 새로운 가치를 만듭니다.'] },
    { letter: 'T', en: 'Together', ko: '조화', lines: ['서로를 존중하는 원팀(One Team)으로,', '함께 더 멀리 나아갑니다.'] },
  ],
} as const;

export type BenefitIcon = 'reward' | 'growth' | 'health' | 'rest' | 'office';

export const benefits: readonly { icon: BenefitIcon; title: string; items: readonly string[] }[] = [
  { icon: 'reward', title: '보상 · 성과', items: ['성과에 따른 보상 · 인센티브 제도', '업계 최고 PSR'] },
  { icon: 'growth', title: '교육 · 성장', items: ['직무 교육', '금융 자격증 취득 지원'] },
  { icon: 'health', title: '건강 · 의료', items: ['정기 건강검진', '독감 예방접종 지원'] },
  { icon: 'rest', title: '휴가 · 휴식', items: ['정기휴가(연 5일)', '경조휴가', '반반차 제도'] },
  { icon: 'office', title: '근무 환경', items: ['여의도 금융 중심지 근무'] },
];

export const closing = {
  title: 'KR투자증권의 끊임없는 성장 여정에 함께하세요.',
  cta: { label: '채용 공고 바로가기', href: '/recruit/' },
} as const;
