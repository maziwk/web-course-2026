import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FILTERS } from '../model/filters.js';
import Filters from './Filters.jsx';

describe('Filters', () => {
  it('рисует кнопку для каждого фильтра из реестра', () => {
    render(createElement(Filters, { options: FILTERS, activeId: 'all', onChange: vi.fn() }));

    expect(screen.getAllByRole('button')).toHaveLength(FILTERS.length);
  });

  it('выделяет активный фильтр', () => {
    render(createElement(Filters, { options: FILTERS, activeId: 'active', onChange: vi.fn() }));

    expect(screen.getByRole('button', { name: 'Активные' })).toHaveClass('filters__button--active');
    expect(screen.getByRole('button', { name: 'Все' })).not.toHaveClass('filters__button--active');
  });

  it('вызывает onChange с id выбранного фильтра', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(createElement(Filters, { options: FILTERS, activeId: 'all', onChange }));

    await user.click(screen.getByRole('button', { name: 'Завершённые' }));

    expect(onChange).toHaveBeenCalledWith('completed');
  });
});
