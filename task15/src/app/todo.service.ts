import { Injectable } from '@angular/core';
import { FILTERS, FilterId, Todo, TodoStats } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [];
  private nextId = 1;

  getVisible(filterId: FilterId): Todo[] {
    const filter = FILTERS.find(({ id }) => id === filterId) ?? FILTERS[0];
    return this.todos.filter(filter.predicate);
  }

  getStats(): TodoStats {
    const completed = this.todos.filter((todo) => todo.completed).length;

    return {
      total: this.todos.length,
      remaining: this.todos.length - completed,
      completed,
    };
  }

  add(text: string): void {
    const todo: Todo = { id: this.nextId, text: text.trim(), completed: false };
    this.nextId += 1;
    this.todos = [...this.todos, todo];
  }

  toggle(id: number): void {
    this.todos = this.todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  remove(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
