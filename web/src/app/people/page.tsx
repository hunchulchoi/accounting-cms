import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchMembers } from '@/lib/strapi';
import { DEMO_MEMBERS } from '@/lib/content';
import { PeopleGrid } from '@/components/people/PeopleGrid';
import { PageIntro } from '@/components/ui/PageIntro';
import { sanitizeRichText } from '@/lib/html-safety';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: '구성원 소개',
  alternates: { canonical: '/people' },
};

export default async function PeoplePage() {
  'use cache';
  cacheTag('members');
  cacheLife('minutes');

  const fetched = await fetchMembers();
  const members = fetched.length > 0 ? fetched : DEMO_MEMBERS;

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      <PageIntro
        title="구성원 소개"
        lead="기업의 과제를 함께 풀어갈 회계·세무 전문가를 만나보세요."
      />

      <Suspense fallback={<p className="mt-6 text-ink-muted">구성원을 불러오는 중입니다.</p>}>
        <PeopleGrid members={members.map(member => ({ ...member, bio: member.bio ? sanitizeRichText(member.bio) : null }))} />
      </Suspense>
    </div>
  );
}
