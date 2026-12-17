/** 자주 묻는 질문 — 출처: 채용 홈페이지 내용 구성2.docx */

export interface FaqItem { q: string; a: readonly string[] }
export interface FaqGroup { id: string; title: string; items: readonly FaqItem[] }

export const faqGroups: readonly FaqGroup[] = [
  {
    id: 'application',
    title: '지원서 작성',
    items: [
      { q: '자율 지원서 양식으로 지원이 가능할까요?', a: ['회사 양식이 아닌 경우, 불이익이 있을 수 있습니다.', '반드시 회사 양식의 지원서를 활용하시기 바랍니다.'] },
      { q: '입사지원시 연령제한이나 성별에 따른 불이익은 없나요?', a: ['연령제한을 두지 않으며, 성별이나 신체장애 등을 이유로 차별을 하지 않습니다.'] },
    ],
  },
  {
    id: 'process',
    title: '채용 과정',
    items: [
      { q: '채용 절차가 어떻게 될까요?', a: ['서류전형 → 인성검사 → 실무진 / 임원 면접전형 → 건강검진의 순으로 일정에 따라 진행됩니다.', '다만 공고별로 세부 전형이 추가 또는 생략될 수 있습니다.'] },
      { q: '전형 결과는 어떻게 확인할 수 있나요?', a: ['이메일을 통해 개별 안내 드리고 있습니다.'] },
      { q: '불합격도 알려주시나요?', a: ['합불 관계없이 지원자 모두에게 결과 안내 드리고 있습니다.'] },
    ],
  },
];
