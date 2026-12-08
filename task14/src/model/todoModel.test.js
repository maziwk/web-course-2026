import { describe, expect, it } from 'vitest';
import { TEXT_MAX_LENGTH, calcStats, createTodo, removeTodo, toggleTodo, validateTodoText } from './todoModel.js';

describe('validateTodoText', () => {
  it('возвращает null для обычного текста', () => {
    expect(validateTodoText('Купить хлеб')).toBeNull();
  });

  it('принимает текст максимальной допустимой длины', () => {
    expect(validateTodoText('а'.repeat(TEXT_MAX_LENGTH))).toBeNull();
  });

  it('отклоняет пустую строку', () => {
    expect(validateTodoText('')).toBe('Введите текст задачи');
  });

  it('отклоняет строку из одних пробелов', () => {
    expect(validateTodoText('     ')).toBe('Введите текст задачи');
  });

  it('отклоняет слишком длинный текст', () => {
    expect(validateTodoText('а'.repeat(TEXT_MAX_LENGTH + 1))).toContain(String(TEXT_MAX_LENGTH));
  });
});

describe('createTodo', () => {
  it('обрезает пробелы и по умолчанию создаёт невыполненную задачу', () => {
    const todo = createTodo('  Позвонить маме  ');

    expect(todo.text).toBe('Позвонить маме');
    expect(todo.completed).toBe(false);
    expect(typeof todo.id).toBe('string');
  });

  it('создаёт задачи с разными id', () => {
    expect(createTodo('первая').id).not.toBe(createTodo('вторая').id);
  });

  it('учитывает переданные статус и время создания', () => {
    const todo = createTodo('готово', true, 12345);

    expect(todo.completed).toBe(true);
    expect(todo.createdAt).toBe(12345);
  });
});

describe('toggleTodo', () => {
  const todos = [
    { id: 'a', text: 'первая', completed: false },
    { id: 'b', text: 'вторая', completed: true },
  ];

  it('переключает только задачу с нужным id', () => {
    const result = toggleTodo(todos, 'a');

    expect(result[0].completed).toBe(true);
    expect(result[1].completed).toBe(true);
  });

  it('возвращает выполненную задачу в активные', () => {
    expect(toggleTodo(todos, 'b')[1].completed).toBe(false);
  });

  it('не меняет исходный массив', () => {
    toggleTodo(todos, 'a');

    expect(todos[0].completed).toBe(false);
  });

  it('ничего не меняет, если id не найден', () => {
    expect(toggleTodo(todos, 'нет такого')).toEqual(todos);
  });
});

describe('removeTodo', () => {
  const todos = [
    { id: 'a', text: 'первая', completed: false },
    { id: 'b', text: 'вторая', completed: true },
  ];

  it('удаляет задачу по id', () => {
    expect(removeTodo(todos, 'a')).toEqual([todos[1]]);
  });

  it('возвращает тот же состав, если id не найден', () => {
    expect(removeTodo(todos, 'нет такого')).toHaveLength(2);
  });
});

describe('calcStats', () => {
  it('считает всего, выполненные и оставшиеся', () => {
    const todos = [
      { id: '1', completed: true },
      { id: '2', completed: false },
      { id: '3', completed: false },
    ];

    expect(calcStats(todos)).toEqual({ total: 3, remaining: 2, completed: 1 });
  });

  it('возвращает нули для пустого списка', () => {
    expect(calcStats([])).toEqual({ total: 0, remaining: 0, completed: 0 });
  });
});
