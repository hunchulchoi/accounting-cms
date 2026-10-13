const path = require('node:path');
const root = path.resolve(__dirname, '..');
const DEMO_CONTENT_PERMISSIONS = ['insight', 'member', 'history', 'popup'].flatMap(name => {
  const fields = Object.keys(require(`${root}/cms/src/api/${name}/content-types/${name}/schema.json`).attributes);
  return ['read', 'create', 'update', 'publish'].map(action => ({ action: `plugin::content-manager.explorer.${action}`, subject: `api::${name}.${name}`, properties: { fields }, conditions: [] }));
});

async function restrictDemoAdmin(client, ownerEmail) {
  if (!ownerEmail || ownerEmail.toLowerCase() === 'demo@firm.kr') throw new Error('A distinct private owner email is required.');
  await client.query('BEGIN');
  try {
    const { rows: roles } = await client.query("SELECT id, code FROM admin_roles WHERE code IN ('strapi-super-admin', 'strapi-editor')");
    const superAdmin = roles.find(role => role.code === 'strapi-super-admin');
    const editor = roles.find(role => role.code === 'strapi-editor');
    if (!superAdmin || !editor) throw new Error('Required admin roles are missing.');
    const { rows: owners } = await client.query('SELECT u.id, u.is_active, EXISTS(SELECT 1 FROM admin_users_roles_lnk l WHERE l.user_id = u.id AND l.role_id = $2) AS super_admin FROM admin_users u WHERE lower(u.email) = lower($1) FOR UPDATE', [ownerEmail, superAdmin.id]);
    if (!owners[0]?.is_active || !owners[0]?.super_admin) throw new Error('Create and activate a private Super Admin before restricting the demo account.');
    const { rows: demos } = await client.query('SELECT id FROM admin_users WHERE email = $1 FOR UPDATE', ['demo@firm.kr']);
    if (!demos[0] || demos[0].id === owners[0].id) throw new Error('Separate demo account not found.');
    // Default Editor existed before content types were added; seed their field permissions.
    for (const permission of DEMO_CONTENT_PERMISSIONS) {
      const { rows: existing } = await client.query('SELECT p.id FROM admin_permissions p JOIN admin_permissions_role_lnk l ON l.permission_id = p.id WHERE l.role_id = $1 AND p.action = $2 AND p.subject = $3', [editor.id, permission.action, permission.subject]);
      if (existing.length) continue;
      const { rows: created } = await client.query('INSERT INTO admin_permissions (action, subject, properties, conditions, created_at, updated_at) VALUES ($1, $2, $3, $4, NOW(), NOW()) RETURNING id', [permission.action, permission.subject, JSON.stringify(permission.properties), '[]']);
      await client.query('INSERT INTO admin_permissions_role_lnk (permission_id, role_id) VALUES ($1, $2)', [created[0].id, editor.id]);
    }
    await client.query('DELETE FROM admin_users_roles_lnk WHERE user_id = $1', [demos[0].id]);
    await client.query('INSERT INTO admin_users_roles_lnk (user_id, role_id, role_ord, user_ord) VALUES ($1, $2, 1, 1)', [demos[0].id, editor.id]);
    await client.query('DELETE FROM strapi_sessions WHERE user_id = $1 AND origin = $2', [String(demos[0].id), 'admin']);
    await client.query('COMMIT');
    return { ownerId: owners[0].id, demoId: demos[0].id };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
module.exports = { restrictDemoAdmin, DEMO_CONTENT_PERMISSIONS };

if (require.main === module) {
  require(root + '/cms/node_modules/dotenv').config({ path: root + '/.env', quiet: true });
  const { Client } = require(root + '/cms/node_modules/pg');
  const emailIndex = process.argv.indexOf('--owner-email');
  if (!process.argv.includes('--apply') || emailIndex < 0) {
    console.error('Usage: node scripts/restrict-demo-admin.cjs --owner-email PRIVATE_ADMIN_EMAIL --apply');
    process.exitCode = 1;
  } else {
    const client = new Client(process.env.DATABASE_URL ? { connectionString: process.env.DATABASE_URL } : {
      host: process.env.DATABASE_HOST, port: Number(process.env.DATABASE_PORT || 5432), database: process.env.DATABASE_NAME,
      user: process.env.DATABASE_USERNAME, password: process.env.DATABASE_PASSWORD,
    });
    (async () => { try { await client.connect(); console.log(await restrictDemoAdmin(client, process.argv[emailIndex + 1])); } finally { await client.end(); } })()
      .catch(error => { console.error(error.message); process.exitCode = 1; });
  }
}
