export const FILTERS = [
  { id: 'all', label: 'Все', predicate: () => true },
  { id: 'active', label: 'Активные', predicate: (todo) => !todo.completed },
  { id: 'completed', label: 'Завершённые', predicate: (todo) => todo.completed },
];

export const DEFAULT_FILTER_ID = 'all';

export function applyFilter(todos, filterId) {
  const filter = FILTERS.find(({ id }) => id === filterId) ?? FILTERS[0];
  return todos.filter(filter.predicate);
}
