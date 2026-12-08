export const TEXT_MAX_LENGTH = 200;

export function validateTodoText(text) {
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    return 'Введите текст задачи';
  }

  if (trimmedText.length > TEXT_MAX_LENGTH) {
    return `Текст не должен быть длиннее ${TEXT_MAX_LENGTH} символов`;
  }

  return null;
}

export function createTodo(text, completed = false, createdAt = Date.now()) {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed,
    createdAt,
  };
}

export function toggleTodo(todos, id) {
  return todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
}

export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

export function calcStats(todos) {
  const completed = todos.filter((todo) => todo.completed).length;

  return {
    total: todos.length,
    remaining: todos.length - completed,
    completed,
  };
}
