import type { Metadata } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { fetchMembers } from '@/lib/strapi';
import { DEMO_MEMBERS } from '@/lib/content';
import { PeopleGrid } from '@/components/people/PeopleGrid';
import { PageIntro } from '@/components/ui/PageIntro';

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
    <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageIntro
        title="구성원 소개"
        lead="회계감사·세무·재무자문 각 분야의 전문가들을 소개합니다."
      />

      <PeopleGrid members={members} />
    </div>
  );
}
