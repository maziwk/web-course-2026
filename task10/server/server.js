import { createApp } from './app.js';
import { DB_FILE, PORT } from './config.js';
import { createDatabase } from './db.js';

createApp(createDatabase(DB_FILE)).listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
