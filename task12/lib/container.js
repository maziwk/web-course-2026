import { getDb } from './db.js';
import { createLazy } from './lazy.js';
import { createCategoriesRepository } from './repositories/categoriesRepository.js';
import { createTransactionsRepository } from './repositories/transactionsRepository.js';

export const getRepositories = createLazy(() => {
  const db = getDb();

  return {
    categories: createCategoriesRepository(db),
    transactions: createTransactionsRepository(db),
  };
});
