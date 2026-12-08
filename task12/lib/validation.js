export const TYPES = ['income', 'expense'];

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CATEGORY_NAME_MAX_LENGTH = 50;
const COMMENT_MAX_LENGTH = 200;

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validateCategoryInput(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';

  if (name.length === 0) {
    return { error: 'Название категории обязательно' };
  }

  if (name.length > CATEGORY_NAME_MAX_LENGTH) {
    return { error: `Название категории не длиннее ${CATEGORY_NAME_MAX_LENGTH} символов` };
  }

  if (!TYPES.includes(body.type)) {
    return { error: 'Тип категории должен быть income или expense' };
  }

  return { value: { name, type: body.type } };
}

export function validateTransactionInput(body, categoriesRepository) {
  const { amount, category_id: categoryId, date, comment } = body ?? {};

  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
    return { error: 'Сумма должна быть числом больше 0' };
  }

  if (!Number.isInteger(categoryId)) {
    return { error: 'Укажите категорию' };
  }

  if (!categoriesRepository.findById(categoryId)) {
    return { error: 'Категория не существует' };
  }

  if (!isValidDate(date)) {
    return { error: 'Дата должна быть в формате ГГГГ-ММ-ДД' };
  }

  let normalizedComment = null;

  if (comment !== undefined && comment !== null) {
    if (typeof comment !== 'string') {
      return { error: 'Комментарий должен быть строкой' };
    }

    const trimmedComment = comment.trim();

    if (trimmedComment.length > COMMENT_MAX_LENGTH) {
      return { error: `Комментарий не длиннее ${COMMENT_MAX_LENGTH} символов` };
    }

    normalizedComment = trimmedComment.length > 0 ? trimmedComment : null;
  }

  return { value: { amount, categoryId, date, comment: normalizedComment } };
}

export function validateTransactionFilters(query) {
  const filters = {};

  if (query.category_id !== undefined) {
    const categoryId = parseId(query.category_id);

    if (categoryId === null) {
      return { error: 'category_id должен быть положительным целым числом' };
    }

    filters.categoryId = categoryId;
  }

  if (query.type !== undefined) {
    if (!TYPES.includes(query.type)) {
      return { error: 'type должен быть income или expense' };
    }

    filters.type = query.type;
  }

  if (query.from !== undefined) {
    if (!isValidDate(query.from)) {
      return { error: 'from должен быть датой в формате ГГГГ-ММ-ДД' };
    }

    filters.from = query.from;
  }

  if (query.to !== undefined) {
    if (!isValidDate(query.to)) {
      return { error: 'to должен быть датой в формате ГГГГ-ММ-ДД' };
    }

    filters.to = query.to;
  }

  if (filters.from !== undefined && filters.to !== undefined && filters.from > filters.to) {
    return { error: 'Дата from не может быть позже даты to' };
  }

  return { value: filters };
}
