// Domain taxonomy shared across insights, members, services (DESIGN.md §1.4)
export const DOMAIN_LABELS: Record<string, string> = {
  audit: '회계감사',
  tax: '세무자문',
  fas: '재무자문',
  venture: '스타트업·벤처',
  notice: '공지',
  general: '일반',
};

export const DOMAIN_BADGE_CLASS: Record<string, string> = {
  audit: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  tax: 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]',
  fas: 'bg-[#FAF5FF] text-[#7E22CE] border-[#E9D5FF]',
  venture: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  notice: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
  general: 'bg-surface-alt text-ink-secondary border-border-sub',
};

export const ROLE_LABELS: Record<string, string> = {
  representative: '대표',
  partner: '파트너',
  accountant: '회계사',
  consultant: '자문위원',
};
