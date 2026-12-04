import { memo } from 'react';
import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">Задач нет</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map(({ id, text, completed }) => (
        <TodoItem key={id} id={id} text={text} completed={completed} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default memo(TodoList);
