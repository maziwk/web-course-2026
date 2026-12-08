import { describe, expect, it } from 'vitest';
import { applySort } from './sorters.js';

const todos = [
  { id: '1', text: 'Бананы', createdAt: 200 },
  { id: '2', text: 'Арбуз', createdAt: 300 },
  { id: '3', text: 'Вишня', createdAt: 100 },
];

const ids = (items) => items.map(({ id }) => id);

describe('applySort', () => {
  it('"oldest" ставит старые задачи первыми', () => {
    expect(ids(applySort(todos, 'oldest'))).toEqual(['3', '1', '2']);
  });

  it('"newest" ставит новые задачи первыми', () => {
    expect(ids(applySort(todos, 'newest'))).toEqual(['2', '1', '3']);
  });

  it('"alpha-asc" сортирует по алфавиту', () => {
    expect(ids(applySort(todos, 'alpha-asc'))).toEqual(['2', '1', '3']);
  });

  it('"alpha-desc" сортирует в обратном алфавитном порядке', () => {
    expect(ids(applySort(todos, 'alpha-desc'))).toEqual(['3', '1', '2']);
  });

  it('возвращает пустой массив для пустого списка', () => {
    expect(applySort([], 'newest')).toEqual([]);
  });

  it('при неизвестном id сортировщика использует первый', () => {
    expect(ids(applySort(todos, 'неизвестный'))).toEqual(['3', '1', '2']);
  });

  it('не мутирует исходный массив', () => {
    applySort(todos, 'newest');

    expect(ids(todos)).toEqual(['1', '2', '3']);
  });
});
