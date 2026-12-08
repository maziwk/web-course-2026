const API_BASE = '/api';

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, options);
  } catch {
    throw new Error('Сервер недоступен. Проверьте подключение к сети.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error ?? `Ошибка сервера: ${response.status}`);
  }

  return data;
}

function jsonOptions(method, body) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

export function fetchCategories() {
  return request('/categories');
}

export function createCategory(category) {
  return request('/categories', jsonOptions('POST', category));
}

export function fetchTransactions({ categoryId, type, from, to }) {
  const params = new URLSearchParams();

  if (categoryId) {
    params.set('category_id', categoryId);
  }

  if (type) {
    params.set('type', type);
  }

  if (from) {
    params.set('from', from);
  }

  if (to) {
    params.set('to', to);
  }

  const query = params.toString();
  return request(query ? `/transactions?${query}` : '/transactions');
}

export function fetchTransaction(id) {
  return request(`/transactions/${id}`);
}

export function createTransaction(transaction) {
  return request('/transactions', jsonOptions('POST', transaction));
}

export function updateTransaction(id, transaction) {
  return request(`/transactions/${id}`, jsonOptions('PUT', transaction));
}

export function deleteTransaction(id) {
  return request(`/transactions/${id}`, { method: 'DELETE' });
}
