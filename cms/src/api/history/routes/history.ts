import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::history.history', {
  config: {
    find: { middlewares: ['global::published-only'] },
    findOne: { middlewares: ['global::published-only'] },
  },
});
