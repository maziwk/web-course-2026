import { memo, useState } from 'react';
import { validateTodoText } from '../model/todoModel.js';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('active');
  const [error, setError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateTodoText(text);
    if (validationError !== null) {
      setError(validationError);
      return;
    }

    onAdd(text, status === 'completed');
    setText('');
    setError(null);
  }

  function handleTextChange(event) {
    setText(event.target.value);
    if (error !== null) {
      setError(null);
    }
  }

  function handleStatusChange(event) {
    setStatus(event.target.value);
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form__row">
        <input
          className="todo-form__input"
          type="text"
          value={text}
          onChange={handleTextChange}
          placeholder="Новая задача"
        />
        <select className="todo-form__select" value={status} onChange={handleStatusChange}>
          <option value="active">Невыполненная</option>
          <option value="completed">Выполненная</option>
        </select>
        <button className="todo-form__button" type="submit">
          Добавить
        </button>
      </div>
      {error !== null && (
        <p className="todo-form__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default memo(TodoForm);
