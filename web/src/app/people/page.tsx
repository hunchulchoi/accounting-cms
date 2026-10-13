import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchMembers } from '@/lib/strapi';
import { PeopleGrid } from '@/components/people/PeopleGrid';

export const metadata: Metadata = {
  title: '구성원 소개',
  alternates: { canonical: '/people' },
};

export default async function PeoplePage() {
  'use cache';
  cacheTag('members');
  cacheLife('minutes');

  const members = await fetchMembers();

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <h1 className="text-3xl font-bold tracking-[-0.025em] text-ink-primary">
        구성원 소개
      </h1>
      <p className="mt-3 max-w-2xl text-base text-ink-secondary">
        회계감사·세무·재무자문 각 분야의 전문가들을 소개합니다.
      </p>

      {members.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border-main bg-surface-alt p-10 text-center text-sm text-ink-muted">
          구성원 정보를 준비 중입니다.
        </p>
      ) : (
        <PeopleGrid members={members} />
      )}
    </div>
  );
}
