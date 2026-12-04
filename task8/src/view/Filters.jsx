import { memo } from 'react';

function Filters({ options, activeId, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Фильтр задач">
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={id === activeId ? 'filters__button filters__button--active' : 'filters__button'}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default memo(Filters);
