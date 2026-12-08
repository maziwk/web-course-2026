import { memo } from 'react';

function SortSelect({ options, value, onChange }) {
  return (
    <label className="sort">
      <span className="sort__label">Сортировка:</span>
      <select className="sort__select" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(({ id, label }) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default memo(SortSelect);
