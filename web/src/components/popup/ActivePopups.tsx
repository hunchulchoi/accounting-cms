import { cacheLife, cacheTag } from 'next/cache';
import { fetchActivePopups } from '@/lib/strapi';
import { PopupLayer } from './PopupLayer';

export async function ActivePopups() {
  'use cache';
  cacheTag('popups');
  cacheLife('minutes');

  const popups = await fetchActivePopups();
  if (popups.length === 0) return null;
  return <PopupLayer popups={popups} />;
}
