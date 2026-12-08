'use client';

import { useEffect, useState } from 'react';
import { validateTransactionForm } from '@/lib/client/validation';
import Message from './Message';

function getToday() {
  return new Date().toLocaleDateString('sv-SE');
}

export default function TransactionForm({ categories, initialValues, submitLabel, onSubmit, onCancel }) {
  const [amount, setAmount] = useState(initialValues ? String(initialValues.amount) : '');
  const [type, setType] = useState(initialValues?.type ?? 'expense');
  const [categoryId, setCategoryId] = useState(initialValues ? String(initialValues.category_id) : '');
  const [date, setDate] = useState(initialValues?.date ?? '');
  const [comment, setComment] = useState(initialValues?.comment ?? '');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!initialValues) {
      setDate(getToday());
    }
  }, [initialValues]);

  const typeCategories = categories.filter((category) => category.type === type);
  const isKnownCategory = typeCategories.some(({ id }) => String(id) === categoryId);
  const effectiveCategoryId = isKnownCategory ? categoryId : typeCategories[0] ? String(typeCategories[0].id) : '';

  function handleTypeChange(event) {
    setType(event.target.value);
    setCategoryId('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const values = {
      amount: amount === '' ? Number.NaN : Number(amount),
      categoryId: effectiveCategoryId === '' ? null : Number(effectiveCategoryId),
      date,
      comment: comment.trim(),
    };

    const validationError = validateTransactionForm(values);

    if (validationError !== null) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await onSubmit({
        amount: values.amount,
        category_id: values.categoryId,
        date: values.date,
        comment: values.comment,
      });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span className="field__label">Сумма</span>
        <input
          className="field__input"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      </label>
      <label className="field">
        <span className="field__label">Тип</span>
        <select className="field__input" value={type} onChange={handleTypeChange}>
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </label>
      <label className="field">
        <span className="field__label">Категория</span>
        <select
          className="field__input"
          value={effectiveCategoryId}
          onChange={(event) => setCategoryId(event.target.value)}
        >
          {typeCategories.map(({ id, name }) => (
            <option key={id} value={String(id)}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="field__label">Дата</span>
        <input className="field__input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </label>
      <label className="field field--grow">
        <span className="field__label">Комментарий</span>
        <input
          className="field__input"
          type="text"
          maxLength={200}
          placeholder="Необязательно"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </label>
      <div className="form__actions">
        <button className="button" type="submit" disabled={isSubmitting}>
          {submitLabel}
        </button>
        {onCancel && (
          <button className="button button--ghost" type="button" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
      <div className="form__message">
        <Message message={error ? { kind: 'error', text: error } : null} />
      </div>
    </form>
  );
}
