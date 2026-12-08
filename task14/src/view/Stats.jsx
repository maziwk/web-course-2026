import { memo } from 'react';

function Stats({ stats }) {
  const { total, remaining, completed } = stats;

  return (
    <p className="stats">
      Всего: {total}, Осталось: {remaining}, Выполнено: {completed}
    </p>
  );
}

export default memo(Stats);
