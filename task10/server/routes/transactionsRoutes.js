import { Router } from 'express';
import { sendServerError } from '../http.js';
import { parseId, validateTransactionFilters, validateTransactionInput } from '../validation.js';

export function createTransactionsRouter(transactionsRepository, categoriesRepository) {
  const router = Router();

  router.get('/', (req, res) => {
    try {
      const { error: validationError, value } = validateTransactionFilters(req.query);

      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      res.json(transactionsRepository.findAll(value));
    } catch (error) {
      sendServerError(res, error);
    }
  });

  router.post('/', (req, res) => {
    try {
      const { error: validationError, value } = validateTransactionInput(req.body, categoriesRepository);

      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      res.status(201).json(transactionsRepository.create(value));
    } catch (error) {
      sendServerError(res, error);
    }
  });

  router.put('/:id', (req, res) => {
    try {
      const id = parseId(req.params.id);

      if (id === null) {
        res.status(400).json({ error: 'Некорректный id операции' });
        return;
      }

      const { error: validationError, value } = validateTransactionInput(req.body, categoriesRepository);

      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      const updated = transactionsRepository.updateById(id, value);

      if (!updated) {
        res.status(404).json({ error: 'Операция не найдена' });
        return;
      }

      res.json(updated);
    } catch (error) {
      sendServerError(res, error);
    }
  });

  router.delete('/:id', (req, res) => {
    try {
      const id = parseId(req.params.id);

      if (id === null) {
        res.status(400).json({ error: 'Некорректный id операции' });
        return;
      }

      if (!transactionsRepository.deleteById(id)) {
        res.status(404).json({ error: 'Операция не найдена' });
        return;
      }

      res.json({ deleted: true, id });
    } catch (error) {
      sendServerError(res, error);
    }
  });

  return router;
}
