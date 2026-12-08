import { typeLabel } from '@/lib/format';

export default function FilterBar({ categories, filters, onChange, onReset }) {
  const isKnownCategory = categories.some(({ id }) => String(id) === filters.categoryId);

  function handleField(name) {
    return (event) => onChange({ ...filters, [name]: event.target.value });
  }

  return (
    <section className="panel">
      <h2 className="panel__title">Фильтры</h2>
      <div className="form">
        <label className="field">
          <span className="field__label">Категория</span>
          <select
            className="field__input"
            value={isKnownCategory ? filters.categoryId : ''}
            onChange={handleField('categoryId')}
          >
            <option value="">Все категории</option>
            {categories.map(({ id, name, type }) => (
              <option key={id} value={String(id)}>
                {name} ({typeLabel(type)})
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field__label">Тип</span>
          <select className="field__input" value={filters.type} onChange={handleField('type')}>
            <option value="">Все типы</option>
            <option value="income">Доходы</option>
            <option value="expense">Расходы</option>
          </select>
        </label>
        <label className="field">
          <span className="field__label">Дата с</span>
          <input className="field__input" type="date" value={filters.from} onChange={handleField('from')} />
        </label>
        <label className="field">
          <span className="field__label">Дата по</span>
          <input className="field__input" type="date" value={filters.to} onChange={handleField('to')} />
        </label>
        <div className="form__actions">
          <button className="button button--ghost" type="button" onClick={onReset}>
            Сбросить
          </button>
        </div>
      </div>
    </section>
  );
}
