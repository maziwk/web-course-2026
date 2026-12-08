export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export type FilterId = 'all' | 'active' | 'completed';

export interface TodoFilter {
  id: FilterId;
  label: string;
  predicate: (todo: Todo) => boolean;
}

export interface TodoStats {
  total: number;
  remaining: number;
  completed: number;
}

export const TEXT_MAX_LENGTH = 100;

export const FILTERS: TodoFilter[] = [
  { id: 'all', label: 'Все', predicate: () => true },
  { id: 'active', label: 'Активные', predicate: (todo) => !todo.completed },
  { id: 'completed', label: 'Завершённые', predicate: (todo) => todo.completed },
];

export function validateText(text: string): string {
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    return 'Введите текст задачи';
  }

  if (trimmedText.length > TEXT_MAX_LENGTH) {
    return `Текст не должен быть длиннее ${TEXT_MAX_LENGTH} символов`;
  }

  return '';
}
