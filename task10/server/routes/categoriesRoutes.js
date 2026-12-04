import { Router } from 'express';
import { sendServerError } from '../http.js';
import { validateCategoryInput } from '../validation.js';

export function createCategoriesRouter(categoriesRepository) {
  const router = Router();

  router.get('/', (req, res) => {
    try {
      res.json(categoriesRepository.findAll());
    } catch (error) {
      sendServerError(res, error);
    }
  });

  router.post('/', (req, res) => {
    try {
      const { error: validationError, value } = validateCategoryInput(req.body);

      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      res.status(201).json(categoriesRepository.create(value));
    } catch (error) {
      sendServerError(res, error);
    }
  });

  return router;
}
