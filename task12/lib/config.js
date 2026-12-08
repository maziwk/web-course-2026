import path from 'node:path';

export const DB_FILE = process.env.VERCEL
  ? '/tmp/database.sqlite'
  : path.join(process.cwd(), 'database.sqlite');
