import type { Core } from '@strapi/strapi';

// Issue 6: unauthenticated visitors may only read (find/findOne) the 4
// public collections. Mutations stay admin-only — never granted here.
export const PUBLIC_READ_ACTIONS: Record<string, string[]> = {
  insight: ['find', 'findOne'],
  member: ['find', 'findOne'],
  history: ['find', 'findOne'],
  popup: ['find', 'findOne'],
};

const desiredActions = (): string[] =>
  Object.entries(PUBLIC_READ_ACTIONS).flatMap(([api, actions]) =>
    actions.map((action) => `api::${api}.${api}.${action}`)
  );

export async function ensurePublicReadPermissions(
  strapi: Core.Strapi,
  publicRole: { id: number }
): Promise<void> {
  const permissionQuery = strapi.db.query('plugin::users-permissions.permission');

  await Promise.all(
    desiredActions().map(async (action) => {
      const exists = await permissionQuery.findOne({
        where: { action, role: publicRole.id },
      });
      if (!exists) {
        await permissionQuery.create({ data: { action, role: publicRole.id } });
      }
    })
  );
}

export default async function seedPublicPermissions(strapi: Core.Strapi): Promise<void> {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!role) {
    strapi.log.warn('users-permissions public role not found; skipping permission seed');
    return;
  }
  await ensurePublicReadPermissions(strapi, role);
}
