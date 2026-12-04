import useTodos from '../controller/useTodos.js';
import { FILTERS } from '../model/filters.js';
import { SORTERS } from '../model/sorters.js';
import Filters from './Filters.jsx';
import RemoteImport from './RemoteImport.jsx';
import SortSelect from './SortSelect.jsx';
import Stats from './Stats.jsx';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';

export default function App() {
  const {
    visibleTodos,
    stats,
    filterId,
    sorterId,
    setFilterId,
    setSorterId,
    addTodo,
    toggleTodo,
    deleteTodo,
    importTodos,
    importState,
  } = useTodos();

  return (
    <main className="app">
      <h1 className="app__title">Todo-list</h1>
      <TodoForm onAdd={addTodo} />
      <div className="toolbar">
        <Filters options={FILTERS} activeId={filterId} onChange={setFilterId} />
        <SortSelect options={SORTERS} value={sorterId} onChange={setSorterId} />
      </div>
      <Stats stats={stats} />
      <TodoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <RemoteImport onImport={importTodos} isLoading={importState.isLoading} error={importState.error} />
    </main>
  );
}
