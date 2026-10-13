const BAD_EXCERPT = '색인 검증용 두 번째 수정본';
const GOOD_EXCERPT = '중소기업 특별세액감면과 연구개발비 세액공제 등 2026년 법인세 개정안의 주요 내용을 살펴봅니다.';

async function repairInsightExcerpt(client, backup) {
  await client.query('BEGIN');
  try {
    const { rows } = await client.query('SELECT id, document_id, excerpt, published_at FROM insights WHERE slug = $1 AND excerpt = $2 FOR UPDATE', ['2026-tax-reform', BAD_EXCERPT]);
    if (!rows.length) { await client.query('COMMIT'); return 0; }
    await backup(rows);
    const result = await client.query('UPDATE insights SET excerpt = $1, updated_at = NOW() WHERE slug = $2 AND excerpt = $3', [GOOD_EXCERPT, '2026-tax-reform', BAD_EXCERPT]);
    await client.query('COMMIT');
    return result.rowCount;
  } catch (error) { await client.query('ROLLBACK'); throw error; }
}
module.exports = { repairInsightExcerpt, BAD_EXCERPT, GOOD_EXCERPT };

if (require.main === module) {
  const path = require('node:path');
  const fs = require('node:fs/promises');
  const root = path.resolve(__dirname, '..');
  require(root + '/cms/node_modules/dotenv').config({ path: root + '/.env', quiet: true });
  const { Client } = require(root + '/cms/node_modules/pg');
  const client = new Client(process.env.DATABASE_URL ? { connectionString: process.env.DATABASE_URL } : {
    host: process.env.DATABASE_HOST, port: Number(process.env.DATABASE_PORT || 5432), database: process.env.DATABASE_NAME,
    user: process.env.DATABASE_USERNAME, password: process.env.DATABASE_PASSWORD,
  });
  (async () => {
    try {
      await client.connect();
      if (!process.argv.includes('--apply')) {
        const result = await client.query('SELECT count(*) FROM insights WHERE slug = $1 AND excerpt = $2', ['2026-tax-reform', BAD_EXCERPT]);
        console.log(`Matching rows: ${result.rows[0].count}. Use --apply to repair with a backup.`);
        return;
      }
      const changed = await repairInsightExcerpt(client, async rows => {
        const backupDir = path.join(root, '.superpowers');
        await fs.mkdir(backupDir, { recursive: true });
        await fs.writeFile(path.join(backupDir, `excerpt-backup-${Date.now()}.json`), JSON.stringify(rows, null, 2), { mode: 0o600 });
      });
      console.log(`Repaired ${changed} matching rows. Reindex this insight and revalidate the insights cache.`);
    } finally { await client.end(); }
  })().catch(error => { console.error(error.message); process.exitCode = 1; });
}
