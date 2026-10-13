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

export interface DemoInsightDetail {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  thumbnailUrl: string;
  authorName: string;
  content: string;
}

export const DEMO_INSIGHTS: DemoInsightDetail[] = [
  {
    id: 1,
    documentId: 'demo-insight-1',
    title: '2026 세법 개정안: 법인세 주요 변화와 기업 실무 대응 가이드',
    slug: '2026-tax-reform',
    category: 'tax',
    excerpt: '중소·벤처기업 특별세액감면 연장 및 R&D 세액공제율 개편에 따른 실무 점검 체크리스트와 대응 전략을 살펴봅니다.',
    publishedAt: '2026-10-12T09:00:00.000Z',
    thumbnailUrl: '/images/advisory-office-v2.webp',
    authorName: '이수진 파트너 세무사',
    content: `
      <p class="lead text-lg font-medium text-ink-secondary mb-8">
        2026년도 정기 국회를 통과한 세법 개정안은 미래 성장 동력 확보를 위한 R&D 투자 인센티브 강화와 중소·중견기업의 고용·투자 세제 지원 확대에 방점이 찍혀 있습니다. 본 리포트에서는 주요 개정 사항과 기업 재무담당자가 즉시 점검해야 할 핵심 실무 포인트를 정리합니다.
      </p>

      <h2>1. R&D 및 국가전략기술 투자 세액공제 개편</h2>
      <p>
        신성장·원천기술 및 국가전략기술에 대한 연구개발비 세액공제 적용 기한이 연장되었으며, 특히 중소기업의 일반 R&D 당기분 세액공제 기본율이 일부 상향 조정되었습니다. 이에 따라 연구소 전담 요원 인건비 산정 및 연구개발계획서의 사전 증빙 체계 구축이 더욱 중요해졌습니다.
      </p>
      
      <div class="my-8 overflow-hidden rounded-2xl border border-border-sub bg-surface-alt p-6">
        <h4 class="text-base font-semibold text-ink-primary mb-2">💡 실무 핵심 체크리스트</h4>
        <ul class="list-disc pl-5 space-y-1 text-sm text-ink-secondary">
          <li>연구전담부서 인력의 전담성 입증 서류 및 연구노트 실시간 작성 여부 점검</li>
          <li>위탁·공동 R&D 비용의 적격 계약서 및 정산 내역 사전 확보</li>
          <li>투자세액공제 대상 유형자산의 취득 및 사업용 자산 여부 검증</li>
        </ul>
      </div>

      <h2>2. 중소기업 특별세액감면 및 통합고용세액공제 점검</h2>
      <p>
        지방 소재 중소기업에 대한 감면율 우대 기조는 유지되나, 수도권 과밀억제권역 내 입주 기업에 대한 감면율 적용 요건이 엄격해졌습니다. 또한 고용 증가 인원에 대한 사후 관리 요건(최소 유지 기간 2년)을 위반할 경우 기공제받은 세액의 추징 리스크가 존재하므로 상시근로자 수 관리가 필수적입니다.
      </p>

      <h2>3. 세무조사 대응 및 과세관청 검증 동향</h2>
      <p>
        최근 국세청은 빅데이터 기반의 세원 분석 시스템을 활용하여 가공 경비 계상, 연구개발비 부당 공제, 특수관계인 간 부당행위계산 부인 혐의를 정밀 스크리닝하고 있습니다. 정기 세무조사 대상 선정 전 자체 세무진단(Health Check)을 통해 취약점을 선제적으로 소명하는 프로세스가 권장됩니다.
      </p>
    `,
  },
  {
    id: 2,
    documentId: 'demo-insight-2',
    title: '내부회계관리제도(K-SOX) 고도화와 감사 대응 핵심 포인트',
    slug: 'internal-accounting-control',
    category: 'audit',
    excerpt: '자산 2조 원 이상 상장사의 연결 내부회계 도입 확대에 따른 IT 통제 및 감사인 커뮤니케이션 성공 전략을 분석합니다.',
    publishedAt: '2026-10-08T09:00:00.000Z',
    thumbnailUrl: '/images/hero-advisory.webp',
    authorName: '김태현 대표 공인회계사',
    content: `
      <p class="lead text-lg font-medium text-ink-secondary mb-8">
        외부감사법 개정 이후 내부회계관리제도는 단순한 컴플라이언스 절차를 넘어 기업 지배구조와 재무 신뢰성을 가늠하는 핵심 지표로 자리 잡았습니다. 특히 연결 기준 내부회계관리제도 감사가 본격화됨에 따라 해외 및 국내 종속회사의 통제 체계 연계가 기업들의 최우선 과제로 부상했습니다.
      </p>

      <h2>1. IT 일반 통제(ITGC)의 중요성 급증</h2>
      <p>
        재무보고에 영향을 미치는 전사적 자원관리(ERP) 시스템의 접근 권한 관리, 프로그램 변경 통제, 전산 운영 통제 미비로 인한 비적정 의견 위험이 급증하고 있습니다. 데이터베이스에 대한 직접 접근 통제(DBAC) 및 업무 분장(SoD) 위배 사례를 상시 모니터링해야 합니다.
      </p>

      <h2>2. 경영진 검토 통제(MRC)의 정밀한 문서화</h2>
      <p>
        충당부채, 자산손상 검토, 공정가치 평가 등 주관적 판단이 개입되는 결산 항목에 대해 경영진이 어떤 가정과 데이터를 검토했는지에 대한 증빙이 핵심 감사의견 포인트가 되고 있습니다.
      </p>
    `,
  },
  {
    id: 3,
    documentId: 'demo-insight-3',
    title: '스타트업 시리즈 B 투자 유치를 위한 재무실사(FDD) 준비 전략',
    slug: 'startup-due-diligence',
    category: 'venture',
    excerpt: 'VC 및 사모펀드 실사 단계에서 발생하는 대표적인 밸류에이션 감액 요인과 선제적 회계 정비 방안을 공유합니다.',
    publishedAt: '2026-09-25T09:00:00.000Z',
    thumbnailUrl: '/images/advisory-office-v2.webp',
    authorName: '박준혁 이사 공인회계사',
    content: `
      <p class="lead text-lg font-medium text-ink-secondary mb-8">
        스타트업이 본격적인 스케일업 단계(시리즈 B 이상)에 진입할 때 기관 투자자들은 재무제표의 숫자뿐만 아니라 내부 통제, 세무 리스크, 스톡옵션 등 잠재 부채 요소를 심층적으로 들여다봅니다. 성공적인 라운드 클로징을 위한 실사 준비 체크리스트를 점검합니다.
      </p>

      <h2>1. 매출 인식 기준(K-IFRS 1115호)의 엄격한 적용</h2>
      <p>
        총액 매출과 순액 매출 구분, 마일스톤 기반 수익 인식 요건 충족 여부는 실사 과정에서 매출 에비타(EBITDA)를 크게 변동시키는 요인입니다. 고객 계약서 상의 권리와 의무를 회계 기준에 맞게 표준화해야 합니다.
      </p>

      <h2>2. 스톡옵션 및 RCPS(상환전환우선주) 평가</h2>
      <p>
        복합금융상품에 대한 파생상품 평가 손익 인식 및 주식보상비용 산정 오류는 감사 수정 분개로 이어져 투자 협상력을 떨어뜨릴 수 있습니다.
      </p>
    `,
  },
];

