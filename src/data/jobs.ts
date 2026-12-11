/** 직무 소개 페이지 콘텐츠 — 출처: 채용 홈페이지 내용 구성2.docx */

export interface JobUnit {
  name: string;
  description: string;
}

export interface JobGroup {
  id: 'sales' | 'management';
  name: string;
  en: string;
  tagline: string;
  /** src/assets/images 내 파일명 */
  image: 'trading-desk' | 'team-meeting';
  imageAlt: string;
  units: readonly JobUnit[];
}

export const jobGroups: readonly JobGroup[] = [
  {
    id: 'sales',
    name: '영업직군',
    en: 'Front Office',
    tagline: '시장의 최전선에서 수익을 창출하는 핵심 부문',
    image: 'trading-desk',
    imageAlt: '여러 대의 시세 모니터 앞에서 키보드로 매매 업무를 하는 모습',
    units: [
      { name: '채권부문', description: '채권 및 국채선물 시장에 대한 깊은 이해를 바탕으로 최적의 매매·영업 전략을 수립하고 실행합니다. 철저한 한도 준수와 리스크 관리로 상품 자산을 효율적으로 운용합니다.' },
      { name: '매크로투자부문', description: '글로벌 거시 경제 흐름과 금융 시장 분석을 기반으로 차별화된 투자 기회를 발굴합니다. 선진 투자 기법 연구로 최적의 자산 운용 전략을 실행합니다.' },
      { name: 'IB부문', description: '기업금융, 인수금융, 부동산 개발 금융 전반의 자문과 주선, 구조화 솔루션을 제공합니다. 프로젝트 금융과 자산유동화로 기업과 자본시장을 연결합니다.' },
      { name: '대체투자부문', description: '실물자산, 유동화 채권, 인프라, 사모펀드, NPL 등 다양한 대체자산을 발굴하고 구조화해 법인·기관투자자에게 안정적인 투자 기회를 제공합니다.' },
    ],
  },
  {
    id: 'management',
    name: '관리직군',
    en: 'Middle & Back Office',
    tagline: '회사의 안정적인 운영과 성장을 지탱하는 관리 부문',
    image: 'team-meeting',
    imageAlt: '재무 보고서와 노트북을 보며 회의하는 모습',
    units: [
      { name: '기획관리본부', description: '중장기 사업·영업 전략을 수립하고 부서별 실적 분석으로 전사 조직을 지원합니다. 신성장 사업 발굴과 라이선스 취득으로 미래 성장 동력을 기획합니다.' },
      { name: '리스크관리본부', description: '경영과 자산 운용 과정의 리스크 요인을 선제적으로 측정하고 분석·관리합니다. 모니터링 체계와 적격성 심사로 금융 사고를 예방합니다.' },
      { name: '재무결제본부', description: '재무제표 작성과 세무 신고, 자금 조달·운용 계획을 집행합니다. 유가증권 매매 결제와 대차 관리, 회사채·기업어음 인수단 업무를 지원합니다.' },
      { name: '준법경영본부', description: '모든 업무가 법령과 내부통제기준을 준수하도록 기준을 수립하고 사전 검토합니다. 계약서 검토, 법률 자문, 자금세탁방지 업무를 수행합니다.' },
      { name: '경영지원본부', description: '인사·총무 지원으로 회사와 임직원의 동반 성장을 돕습니다. 비즈니스 인프라와 사내 정보시스템 환경을 구축해 업무 생산성을 높입니다.' },
    ],
  },
];
