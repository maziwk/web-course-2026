import { memo } from 'react';

function TodoItem({ id, text, completed, onToggle, onDelete }) {
  return (
    <li className={completed ? 'todo-item todo-item--completed' : 'todo-item'}>
      <label className="todo-item__label">
        <input type="checkbox" checked={completed} onChange={() => onToggle(id)} />
        <span className="todo-item__text">{text}</span>
      </label>
      <button className="todo-item__delete" type="button" onClick={() => onDelete(id)}>
        Удалить
      </button>
    </li>
  );
}

export default memo(TodoItem);
