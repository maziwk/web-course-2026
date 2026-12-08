import { render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import TodoList from './TodoList.jsx';

const todos = [
  { id: '1', text: 'Первая', completed: false },
  { id: '2', text: 'Вторая', completed: true },
];

describe('TodoList', () => {
  it('показывает сообщение, если задач нет', () => {
    render(createElement(TodoList, { todos: [], onToggle: vi.fn(), onDelete: vi.fn() }));

    expect(screen.getByText('Задач нет')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('рисует все переданные задачи', () => {
    render(createElement(TodoList, { todos, onToggle: vi.fn(), onDelete: vi.fn() }));

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Первая')).toBeInTheDocument();
    expect(screen.getByText('Вторая')).toBeInTheDocument();
  });
});
