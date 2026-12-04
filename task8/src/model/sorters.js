export const SORTERS = [
  { id: 'oldest', label: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  { id: 'newest', label: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  { id: 'alpha-asc', label: 'По алфавиту (А→Я)', compare: (a, b) => a.text.localeCompare(b.text, 'ru') },
  { id: 'alpha-desc', label: 'По алфавиту (Я→А)', compare: (a, b) => b.text.localeCompare(a.text, 'ru') },
];

export const DEFAULT_SORTER_ID = 'oldest';

export function applySort(todos, sorterId) {
  const sorter = SORTERS.find(({ id }) => id === sorterId) ?? SORTERS[0];
  return [...todos].sort(sorter.compare);
}
