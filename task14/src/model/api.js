const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

export async function fetchRemoteTodos() {
  const response = await fetch(TODOS_URL);

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const items = await response.json();
  return items.map(({ title, completed }) => ({ text: title, completed }));
}
