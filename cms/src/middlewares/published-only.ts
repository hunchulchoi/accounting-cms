import type { Core } from '@strapi/strapi';

/** Public REST reads never expose drafts; admin previews use content-manager. */
const publishedOnly = (): Core.MiddlewareHandler => async (ctx, next) => {
  if (ctx.query.status !== undefined && ctx.query.status !== 'published') {
    return ctx.forbidden('Only published content is available.');
  }
  ctx.query.status = 'published';
  await next();
};
export default publishedOnly;
