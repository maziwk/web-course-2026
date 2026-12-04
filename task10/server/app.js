import cors from 'cors';
import express from 'express';
import { sendServerError } from './http.js';
import { createCategoriesRepository } from './repositories/categoriesRepository.js';
import { createTransactionsRepository } from './repositories/transactionsRepository.js';
import { createCategoriesRouter } from './routes/categoriesRoutes.js';
import { createTransactionsRouter } from './routes/transactionsRoutes.js';

export function createApp(db) {
  const app = express();
  const categoriesRepository = createCategoriesRepository(db);
  const transactionsRepository = createTransactionsRepository(db);

  app.use(cors());
  app.use(express.json());

  app.use('/categories', createCategoriesRouter(categoriesRepository));
  app.use('/transactions', createTransactionsRouter(transactionsRepository, categoriesRepository));

  app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
  });

  app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
      res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
      return;
    }

    sendServerError(res, error);
  });

  return app;
}
