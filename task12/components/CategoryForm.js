'use client';

import { useState } from 'react';
import { validateCategoryForm } from '@/lib/client/validation';
import Message from './Message';

export default function CategoryForm({ onCreate }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [message, setMessage] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    const values = { name: name.trim(), type };
    const validationError = validateCategoryForm(values);

    if (validationError !== null) {
      setMessage({ kind: 'error', text: validationError });
      return;
    }

    try {
      await onCreate(values);
      setName('');
      setMessage({ kind: 'success', text: 'Категория создана' });
    } catch (createError) {
      setMessage({ kind: 'error', text: createError.message });
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field field--grow">
        <span className="field__label">Название</span>
        <input
          className="field__input"
          type="text"
          maxLength={50}
          placeholder="Например, Кафе"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <label className="field">
        <span className="field__label">Тип</span>
        <select className="field__input" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </label>
      <div className="form__actions">
        <button className="button" type="submit">
          Создать
        </button>
      </div>
      <div className="form__message">
        <Message message={message} />
      </div>
    </form>
  );
}
