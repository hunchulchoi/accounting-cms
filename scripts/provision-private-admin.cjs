async function provisionPrivateAdmin(client, email, name, passwordHash, persistCredentials) {
  if (!email || !email.includes('@') || email.toLowerCase() === 'demo@firm.kr') throw new Error('A distinct private email is required.');
  await client.query('BEGIN');
  try {
    const { rows: roles } = await client.query("SELECT id FROM admin_roles WHERE code = 'strapi-super-admin'");
    if (!roles[0]) throw new Error('Super Admin role is missing.');
    const { rows: existing } = await client.query('SELECT u.id, u.is_active, EXISTS(SELECT 1 FROM admin_users_roles_lnk l WHERE l.user_id = u.id AND l.role_id = $2) AS super_admin FROM admin_users u WHERE lower(u.email) = lower($1) FOR UPDATE', [email, roles[0].id]);
    if (existing[0]) {
      if (!existing[0].is_active || !existing[0].super_admin) throw new Error('Existing account must already be an active Super Admin.');
      await client.query('COMMIT');
      return { id: existing[0].id, created: false };
    }
    const { rows: users } = await client.query("INSERT INTO admin_users (firstname, lastname, email, password, is_active, blocked, prefered_language, created_at, updated_at) VALUES ($1, '', $2, $3, TRUE, FALSE, 'ko', NOW(), NOW()) RETURNING id", [name, email, passwordHash]);
    await client.query('INSERT INTO admin_users_roles_lnk (user_id, role_id, role_ord, user_ord) VALUES ($1, $2, 1, 1)', [users[0].id, roles[0].id]);
    await persistCredentials();
    await client.query('COMMIT');
    return { id: users[0].id, created: true };
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
module.exports = { provisionPrivateAdmin };

if (require.main === module) {
  const path = require('node:path');
  const fs = require('node:fs/promises');
  const root = path.resolve(__dirname, '..');
  require(root + '/cms/node_modules/dotenv').config({ path: root + '/.env', quiet: true });
  const { Client } = require(root + '/cms/node_modules/pg');
  const bcrypt = require(root + '/cms/node_modules/bcryptjs');
  const { randomBytes } = require('node:crypto');
  const emailIndex = process.argv.indexOf('--owner-email');
  if (emailIndex < 0 || !process.argv.includes('--apply')) {
    console.error('Usage: node scripts/provision-private-admin.cjs --owner-email PRIVATE_ADMIN_EMAIL --apply');
    process.exitCode = 1;
  } else {
    const client = new Client(process.env.DATABASE_URL ? { connectionString: process.env.DATABASE_URL } : {
      host: process.env.DATABASE_HOST, port: Number(process.env.DATABASE_PORT || 5432), database: process.env.DATABASE_NAME,
      user: process.env.DATABASE_USERNAME, password: process.env.DATABASE_PASSWORD,
    });
    (async () => {
      try {
        await client.connect();
        const email = process.argv[emailIndex + 1];
        const password = randomBytes(24).toString('base64url');
        const credentialsFile = path.join(root, '.superpowers/private-admin-credentials.json');
        const result = await provisionPrivateAdmin(client, email, '운영 관리자', await bcrypt.hash(password, 12), async () => {
          await fs.mkdir(path.dirname(credentialsFile), { recursive: true, mode: 0o700 });
          await fs.writeFile(credentialsFile, JSON.stringify({ email, password, adminUrl: 'https://accounting-cms.devfor.link/admin' }, null, 2), { mode: 0o600, flag: 'wx' });
        });
        console.log({ id: result.id, created: result.created, credentialsFile: result.created ? credentialsFile : undefined });
      } finally { await client.end(); }
    })().catch(error => { console.error(error.message); process.exitCode = 1; });
  }
}
