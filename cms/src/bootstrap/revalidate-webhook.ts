import type { Core } from '@strapi/strapi';

// Issue 11: auto-register the Next.js on-demand ISR webhook at boot when
// REVALIDATE_URL is configured. Idempotent — skips if a webhook for the
// same URL already exists.
const EVENTS = [
  'entry.create',
  'entry.update',
  'entry.delete',
  'entry.publish',
  'entry.unpublish',
];

export default async function seedRevalidateWebhook(strapi: Core.Strapi): Promise<void> {
  const url = process.env.REVALIDATE_URL;
  if (!url) return;

  const store = strapi.get('webhookStore');
  const runner = strapi.get('webhookRunner');
  const existing = (await store.findWebhooks()).find((w: { url: string }) => w.url === url);

  if (existing) {
    if (!existing.isEnabled) {
      await store.updateWebhook(existing.id, { ...existing, isEnabled: true });
    }
    return;
  }

  const webhook = await store.createWebhook({
    name: 'nextjs-on-demand-isr',
    url,
    headers: { 'x-revalidate-secret': process.env.REVALIDATE_SECRET ?? '' },
    events: EVENTS,
    isEnabled: true,
  });
  runner.add(webhook);
  strapi.log.info(`registered ISR revalidate webhook -> ${url}`);
}
