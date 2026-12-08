import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import TodoForm from './TodoForm.jsx';

function setup() {
  const onAdd = vi.fn();
  const user = userEvent.setup();
  render(createElement(TodoForm, { onAdd }));
  return { onAdd, user };
}

describe('TodoForm', () => {
  it('показывает поле ввода, выбор типа и кнопку добавления', () => {
    setup();

    expect(screen.getByPlaceholderText('Новая задача')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  it('вызывает onAdd с текстом и невыполненным статусом по умолчанию', async () => {
    const { onAdd, user } = setup();

    await user.type(screen.getByPlaceholderText('Новая задача'), 'Купить хлеб');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Купить хлеб', false);
  });

  it('передаёт выполненный статус, если выбран тип "Выполненная"', async () => {
    const { onAdd, user } = setup();

    await user.type(screen.getByPlaceholderText('Новая задача'), 'Уже сделано');
    await user.selectOptions(screen.getByRole('combobox'), 'completed');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(onAdd).toHaveBeenCalledWith('Уже сделано', true);
  });

  it('очищает поле после успешного добавления', async () => {
    const { user } = setup();
    const input = screen.getByPlaceholderText('Новая задача');

    await user.type(input, 'Задача');
    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(input).toHaveValue('');
  });

  it('показывает ошибку и не вызывает onAdd при пустом тексте', async () => {
    const { onAdd, user } = setup();

    await user.click(screen.getByRole('button', { name: 'Добавить' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Введите текст задачи');
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('убирает сообщение об ошибке, когда пользователь начинает печатать', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Добавить' }));
    await user.type(screen.getByPlaceholderText('Новая задача'), 'а');

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
