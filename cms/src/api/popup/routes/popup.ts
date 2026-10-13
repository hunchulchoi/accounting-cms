import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::popup.popup', {
  config: {
    find: { middlewares: ['global::published-only'] },
    findOne: { middlewares: ['global::published-only'] },
  },
});
