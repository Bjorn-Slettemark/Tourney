import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';

const __filename$1 = fileURLToPath(import.meta.url);
dirname(__filename$1);
const DB_PATH = process.env.DATABASE_PATH || join(process.cwd(), "data", "tournament.db");
const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

export { db as d };
//# sourceMappingURL=index3-udmEhse4.js.map
