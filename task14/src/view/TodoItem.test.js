import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import TodoItem from './TodoItem.jsx';

function setup(props = {}) {
  const onToggle = vi.fn();
  const onDelete = vi.fn();
  const user = userEvent.setup();
  const allProps = { id: 'todo-1', text: 'Выучить React', completed: false, onToggle, onDelete, ...props };

  render(createElement('ul', null, createElement(TodoItem, allProps)));

  return { onToggle, onDelete, user };
}

describe('TodoItem', () => {
  it('показывает текст задачи', () => {
    setup();

    expect(screen.getByText('Выучить React')).toBeInTheDocument();
  });

  it('отмечает чекбокс у выполненной задачи', () => {
    setup({ completed: true });

    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('не отмечает чекбокс у невыполненной задачи', () => {
    setup({ completed: false });

    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it('добавляет модификатор выполненной задаче', () => {
    setup({ completed: true });

    expect(screen.getByRole('listitem')).toHaveClass('todo-item--completed');
  });

  it('вызывает onToggle с id при клике на чекбокс', async () => {
    const { onToggle, user } = setup();

    await user.click(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledWith('todo-1');
  });

  it('вызывает onDelete с id при клике на кнопку удаления', async () => {
    const { onDelete, user } = setup();

    await user.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(onDelete).toHaveBeenCalledWith('todo-1');
  });
});
