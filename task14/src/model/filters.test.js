import { describe, expect, it } from 'vitest';
import { DEFAULT_FILTER_ID, FILTERS, applyFilter } from './filters.js';

const todos = [
  { id: '1', text: 'активная', completed: false },
  { id: '2', text: 'выполненная', completed: true },
  { id: '3', text: 'ещё активная', completed: false },
];

describe('applyFilter', () => {
  it('фильтр "all" возвращает все задачи', () => {
    expect(applyFilter(todos, 'all')).toHaveLength(3);
  });

  it('фильтр "active" оставляет только невыполненные', () => {
    expect(applyFilter(todos, 'active').map(({ id }) => id)).toEqual(['1', '3']);
  });

  it('фильтр "completed" оставляет только выполненные', () => {
    expect(applyFilter(todos, 'completed').map(({ id }) => id)).toEqual(['2']);
  });

  it('возвращает пустой массив, если подходящих задач нет', () => {
    const onlyActive = todos.filter(({ completed }) => !completed);

    expect(applyFilter(onlyActive, 'completed')).toEqual([]);
  });

  it('возвращает пустой массив для пустого списка', () => {
    expect(applyFilter([], 'all')).toEqual([]);
  });

  it('при неизвестном id фильтра применяет первый фильтр', () => {
    expect(applyFilter(todos, 'неизвестный')).toHaveLength(3);
  });

  it('не меняет исходный массив', () => {
    applyFilter(todos, 'completed');

    expect(todos).toHaveLength(3);
  });
});

describe('FILTERS', () => {
  it('содержит фильтр по умолчанию', () => {
    expect(FILTERS.some(({ id }) => id === DEFAULT_FILTER_ID)).toBe(true);
  });
});
