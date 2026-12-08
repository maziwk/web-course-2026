import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchRemoteTodos } from '../model/api.js';
import { applyFilter, DEFAULT_FILTER_ID } from '../model/filters.js';
import { applySort, DEFAULT_SORTER_ID } from '../model/sorters.js';
import { loadTodos, saveTodos } from '../model/storage.js';
import { calcStats, createTodo, removeTodo, toggleTodo } from '../model/todoModel.js';

export default function useTodos() {
  const [todos, setTodos] = useState(loadTodos);
  const [filterId, setFilterId] = useState(DEFAULT_FILTER_ID);
  const [sorterId, setSorterId] = useState(DEFAULT_SORTER_ID);
  const [importState, setImportState] = useState({ isLoading: false, error: null });

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((text, completed) => {
    const todo = createTodo(text, completed);
    setTodos((current) => [...current, todo]);
  }, []);

  const handleToggle = useCallback((id) => {
    setTodos((current) => toggleTodo(current, id));
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos((current) => removeTodo(current, id));
  }, []);

  const importTodos = useCallback(async () => {
    setImportState({ isLoading: true, error: null });

    try {
      const remoteTodos = await fetchRemoteTodos();
      const now = Date.now();
      const created = remoteTodos.map(({ text, completed }, index) => createTodo(text, completed, now + index));
      setTodos((current) => [...current, ...created]);
      setImportState({ isLoading: false, error: null });
    } catch {
      setImportState({ isLoading: false, error: 'Не удалось загрузить задачи с сервера' });
    }
  }, []);

  const visibleTodos = useMemo(
    () => applySort(applyFilter(todos, filterId), sorterId),
    [todos, filterId, sorterId],
  );

  const stats = useMemo(() => calcStats(todos), [todos]);

  return {
    visibleTodos,
    stats,
    filterId,
    sorterId,
    setFilterId,
    setSorterId,
    addTodo,
    toggleTodo: handleToggle,
    deleteTodo: handleDelete,
    importTodos,
    importState,
  };
}
