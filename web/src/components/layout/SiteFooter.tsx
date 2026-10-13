import Link from 'next/link';
import Image from 'next/image';
import { footerGroups, companyInfo } from '@/lib/nav';
import { DemoLoginModal } from '@/components/layout/DemoLoginModal';

export function SiteFooter() {
  return (
    <footer className="bg-primary text-ink-inverse/80">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr] lg:px-10">
        {/* Company info (IA §5) */}
        <div>
          <Link href="/" className="inline-flex items-center" aria-label="Horizon Trust 홈">
            <Image
              src="/images/horizon-trust-logo.svg"
              alt="Horizon Trust 회계법인 로고"
              width={188}
              height={40}
            />
          </Link>
          <p className="mt-3 text-sm font-semibold text-ink-inverse/80">{companyInfo.name}</p>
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
                    className="text-ink-inverse/70 transition-colors duration-200 hover:text-ink-inverse"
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
        <div className="mx-auto flex flex-col gap-4 sm:flex-row max-w-[1240px] sm:items-center sm:justify-between px-5 py-5 sm:px-8 lg:px-10">
          <p className="text-xs text-ink-inverse/50">
            © {companyInfo.foundedYear} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <DemoLoginModal adminUrl={`${process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337'}/admin`} />
            <a
              href={`${process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337'}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-white/15 px-4 text-xs font-medium text-ink-inverse/60 transition-colors hover:bg-white/10 hover:text-ink-inverse"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
              관리자 로그인
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
