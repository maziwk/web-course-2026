import { fileURLToPath } from 'node:url';

export const PORT = 3001;
export const DB_FILE = fileURLToPath(new URL('./database.sqlite', import.meta.url));
