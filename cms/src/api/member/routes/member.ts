import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::member.member', {
  config: {
    find: { middlewares: ['global::published-only'] },
    findOne: { middlewares: ['global::published-only'] },
  },
});
