import Link from 'next/link';
import { footerGroups, companyInfo } from '@/lib/nav';
import { CopyrightYear } from './CopyrightYear';

export function SiteFooter() {
  return (
    <footer className="bg-primary text-ink-inverse/80">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr] lg:px-10">
        {/* Company info (IA §5) */}
        <div>
          <p className="text-lg font-bold text-ink-inverse">{companyInfo.name}</p>
          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-inverse/60">대표</dt>
              <dd>{companyInfo.ceo}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-inverse/60">사업자등록번호</dt>
              <dd>{companyInfo.registrationNo}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-inverse/60">주소</dt>
              <dd>{companyInfo.address}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-ink-inverse/60">대표전화</dt>
              <dd>{companyInfo.tel}</dd>
            </div>
          </dl>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-sm font-semibold text-ink-inverse">{group.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-inverse/70 transition-colors hover:text-ink-inverse"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-5 py-5 text-xs text-ink-inverse/50 sm:px-8 lg:px-10">
          © <CopyrightYear /> {companyInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
