// Static page copy — Phase 1 정적 콘텐츠 (CMS 전환은 Phase 2 옵션, docs/02 §6)
export interface ServiceDetail {
  slug: string;
  title: string;
  summary: string;
  description: string;
  offerings: string[];
  process: { step: string; description: string }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'audit',
    title: '회계감사 & 재무자문',
    summary: '법정감사·임의감사와 내부회계관리제도 구축 자문',
    description:
      '외감법상 법정감사부터 IPO 준비를 위한 특별감사, 내부회계관리제도 설계·평가까지. Big4 출신 감사 전문가가 기업의 재무 신뢰성을 입증합니다.',
    offerings: [
      '외부감사 대상 법인 법정감사',
      'IPO·투자유치 목적 특별·임의감사',
      '내부회계관리제도 설계 및 운영평가 자문',
      'M&A 재무실사(FDD) 및 기업가치평가',
      'IFRS·K-GAAP 회계처리 자문',
    ],
    process: [
      { step: '사전 협의', description: '감사 범위·일정·보수 협의 및 감사계약 체결' },
      { step: '감사 계획', description: '중요성·위험평가 기반 감사절차 수립' },
      { step: '필드워크', description: '재무제표 검증, 증빙 확인, 질의·조정' },
      { step: '보고', description: '감사의견서 발행 및 경영진 커뮤니케이션' },
    ],
  },
  {
    slug: 'tax',
    title: '세무자문 & 세무조사 대응',
    summary: '법인세·부가세 신고부터 세무조사 대응까지',
    description:
      '정기 세무신고의 정확성은 물론, 세무조사 사전 점검과 조사 단계의 실무 대응까지. 국세청 출신 전문가가 리스크를 최소화합니다.',
    offerings: [
      '법인세·부가세·원천세 정기 신고 대행',
      '세무조사 사전 모의진단 및 실시간 대응',
      '조세불복(과세전적부심사·심사청구) 대리',
      '경정청구·환급 검토',
      '세무 리스크 진단 및 절세 플랜 수립',
    ],
    process: [
      { step: '현황 진단', description: '신고 내역·세무 리스크 분석' },
      { step: '전략 수립', description: '절세 포인트·대응 전략 설계' },
      { step: '신고·대응', description: '신고 대행 또는 조사 대응 수행' },
      { step: '사후 관리', description: '결과 검토 및 차기 개선안 제시' },
    ],
  },
  {
    slug: 'venture',
    title: '스타트업 & 벤처 인증',
    summary: '벤처 인증, 스톡옵션, 투자 유치 실사 지원',
    description:
      '스타트업 특화 회계·세무. 벤처기업 인증부터 스톡옵션 설계, 시리즈 투자 실사 대응까지 성장 단계별 맞춤 자문을 제공합니다.',
    offerings: [
      '벤처기업 확인·혁신기업 인증 지원',
      '스톡옵션 부여·행가 산정 및 세무 처리',
      '투자 계약(투자계약서·주주간계약) 재무 검토',
      'VC 실사(FDD) 대응 및 자료 패키지 준비',
      '스타트업 전용 기장·자금 관리 아웃소싱',
    ],
    process: [
      { step: '단계 진단', description: '투자 단계·인증 요건·세무 현황 파악' },
      { step: '설계', description: '인증·스톡옵션·지배구조 최적안 설계' },
      { step: '실행', description: '서류 준비·신청·실사 대응 지원' },
      { step: '성장 지원', description: '라운드별 재무 자문 지속 제공' },
    ],
  },
  {
    slug: 'succession',
    title: '가업승계 & 상속·증여',
    summary: '가업승계 플랜과 상속·증여세 절세 설계',
    description:
      '10년을 내다보는 승계 로드맵. 지분 구조 정리, 가업승계 공제 요건 충족, 상속·증여세 시뮬레이션까지 단계별로 설계합니다.',
    offerings: [
      '가업승계 중장기 로드맵 수립',
      '상속·증여세 사전 시뮬레이션 및 절세 설계',
      '가업상속공제·가업승계 증여세 과세특례 검토',
      '지분 구조 재설계 및 주식 가치평가',
      '신고 대행 및 사후 요건 관리',
    ],
    process: [
      { step: '승계 진단', description: '지분 구조·자산 규모·요건 분석' },
      { step: '플랜 설계', description: '시기별 승계 시나리오와 세액 시뮬레이션' },
      { step: '단계 실행', description: '증여·지분이전·공제 신고 실행' },
      { step: '요건 관리', description: '사후 요건 모니터링 및 재검토' },
    ],
  },
];

export const ABOUT = {
  greeting: {
    title: '대표 인사말',
    body: '숫자는 기업의 언어입니다. 저희는 그 언어를 정확히 해석해, 의사결정의 확신으로 바꿔드립니다. 회계감사·세무·자문 각 분야 최고의 전문가들이 고객의 지평선 너머까지 함께합니다.',
    author: '대표이사',
    photoUrl: '/images/ceo-greeting.webp',
  },
  mission: '기업의 재무 건전성을 지키는 정직한 전문가 그룹',
  values: [
    { title: '정확성', description: '모든 숫자와 근거를 끝까지 검증합니다.' },
    { title: '투명성', description: '절차와 보수를 숨김없이 공개합니다.' },
    { title: '전문성', description: '분야별 전문가가 직접 책임지고 수행합니다.' },
  ],
};

export const DEMO_MEMBERS = [
  {
    id: 1,
    documentId: 'demo-member-1',
    name: '김태현',
    nameEn: 'Taehyun Kim',
    role: 'representative',
    department: '감사 및 기업자문 총괄',
    email: 'th.kim@horizontrust.co.kr',
    bio: '<p>삼일회계법인 파트너 출신으로 20년 이상의 회계감사 및 내부회계관리제도 구축 경력을 보유하고 있습니다. 유수의 상장사 및 금융기관의 감사를 주도했습니다.</p>',
    sortOrder: 1,
    photoUrl: '/images/member-1-v2.webp',
    specialties: [
      { domain: 'audit', label: '법정감사' },
      { domain: 'fas', label: '내부회계' },
    ],
  },
  {
    id: 2,
    documentId: 'demo-member-2',
    name: '이수진',
    nameEn: 'Sujin Lee',
    role: 'partner',
    department: '세무자문본부',
    email: 'sj.lee@horizontrust.co.kr',
    bio: '<p>서울지방국세청 조사국 출신 세무전문가로 법인세 세무조사 대응 및 조세불복 분야의 독보적 실적을 가지고 있습니다.</p>',
    sortOrder: 2,
    photoUrl: '/images/member-2-v2.webp',
    specialties: [
      { domain: 'tax', label: '세무조사' },
      { domain: 'tax', label: '조세불복' },
    ],
  },
  {
    id: 3,
    documentId: 'demo-member-3',
    name: '박준혁',
    nameEn: 'Junhyuk Park',
    role: 'accountant',
    department: 'M&A 및 가치평가본부',
    email: 'jh.park@horizontrust.co.kr',
    bio: '<p>삼정KPMG FAS 출신으로 다수의 크로스보더 M&A 재무실사(FDD)와 비상장주식 가치평가 업무를 성공적으로 완수했습니다.</p>',
    sortOrder: 3,
    photoUrl: '/images/member-3-v2.webp',
    specialties: [
      { domain: 'fas', label: '재무실사' },
      { domain: 'venture', label: '기업가치평가' },
    ],
  },
  {
    id: 4,
    documentId: 'demo-member-4',
    name: '최은지',
    nameEn: 'Eunji Choi',
    role: 'accountant',
    department: '스타트업 혁신성장팀',
    email: 'ej.choi@horizontrust.co.kr',
    bio: '<p>초기 스타트업부터 시리즈 C 단계 기업들의 벤처인증, 스톡옵션 설계 및 지배구조 개편 자문을 전담하고 있습니다.</p>',
    sortOrder: 4,
    photoUrl: '/images/member-4-v2.webp',
    specialties: [
      { domain: 'venture', label: '벤처인증' },
      { domain: 'tax', label: '스톡옵션' },
    ],
  },
];

