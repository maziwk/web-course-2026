import { CATEGORY_NAME_MAX_LENGTH, COMMENT_MAX_LENGTH } from './config.js';

export function validateTransactionForm({ amount, categoryId, date, comment }) {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Введите сумму больше 0';
  }

  if (categoryId === null) {
    return 'Выберите категорию';
  }

  if (date === '') {
    return 'Укажите дату';
  }

  if (comment.length > COMMENT_MAX_LENGTH) {
    return `Комментарий не должен быть длиннее ${COMMENT_MAX_LENGTH} символов`;
  }

  return null;
}

export function validateCategoryForm({ name }) {
  if (name.length === 0) {
    return 'Введите название категории';
  }

  if (name.length > CATEGORY_NAME_MAX_LENGTH) {
    return `Название не должно быть длиннее ${CATEGORY_NAME_MAX_LENGTH} символов`;
  }

  return null;
}

export function validateFilters({ from, to }) {
  if (from !== '' && to !== '' && from > to) {
    return 'Дата «с» не может быть позже даты «по»';
  }

  return null;
}
