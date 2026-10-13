import type { Core } from '@strapi/strapi';
import seedPublicPermissions from './bootstrap/public-permissions';
import seedRevalidateWebhook from './bootstrap/revalidate-webhook';
import searchIndexer from './bootstrap/search-indexer';
import ensureAdminLayouts from './bootstrap/admin-layouts';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureAdminLayouts(strapi);
    await seedPublicPermissions(strapi);
    await seedRevalidateWebhook(strapi);
    await searchIndexer(strapi);
  },
};
