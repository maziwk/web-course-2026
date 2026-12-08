import { render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import Stats from './Stats.jsx';

describe('Stats', () => {
  it('показывает всего, оставшиеся и выполненные задачи', () => {
    render(createElement(Stats, { stats: { total: 5, remaining: 3, completed: 2 } }));

    expect(screen.getByText('Всего: 5, Осталось: 3, Выполнено: 2')).toBeInTheDocument();
  });
});
