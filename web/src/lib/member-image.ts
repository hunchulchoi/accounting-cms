type PortraitMember = { photoUrl: string | null; sortOrder: number };

/** Keep demo portraits stable when the visitor filters the directory. */
export function getMemberPhoto(member: PortraitMember): { src: string; isDemo: boolean } {
  const index = (Math.max(1, Math.trunc(member.sortOrder) || 1) - 1) % 4 + 1;
  const src = member.photoUrl || `/images/member-${index}-v2.webp`;
  return { src, isDemo: /^\/images\/member-\d(?:-v2)?\.webp$/.test(src) };
}
