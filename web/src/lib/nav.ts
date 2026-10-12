export interface NavLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const gnbItems: NavLink[] = [
  { label: '법인 소개', href: '/about' },
  { label: '업무 영역', href: '/services' },
  { label: '구성원 소개', href: '/people' },
  { label: '인사이트', href: '/insights' },
];

export const ctaItem: NavLink = { label: '상담 문의', href: '/contact' };

export const serviceLinks: NavLink[] = [
  { label: '회계감사 & 재무자문', href: '/services/audit' },
  { label: '세무자문 & 세무조사 대응', href: '/services/tax' },
  { label: '스타트업 & 벤처 인증', href: '/services/venture' },
  { label: '가업승계 & 상속·증여', href: '/services/succession' },
];

export const footerGroups: FooterGroup[] = [
  {
    title: '바로가기',
    links: [
      ...gnbItems,
      ...serviceLinks,
      ctaItem,
    ],
  },
  {
    title: '법적 고지',
    links: [
      { label: '개인정보처리방침', href: '/legal/privacy' },
      { label: '이용약관', href: '/legal/terms' },
    ],
  },
];

export const companyInfo = {
  name: '회계법인',
  ceo: '대표이사',
  registrationNo: '000-00-00000',
  address: '서울특별시 강남구 테헤란로 000',
  tel: '02-0000-0000',
  email: 'contact@example.com',
  foundedYear: 2026,
} as const;
