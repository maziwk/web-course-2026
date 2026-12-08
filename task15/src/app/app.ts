import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FILTERS, FilterId, Todo, TodoStats, validateText } from './todo.model';
import { TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  newText = '';
  error = '';
  activeFilter: FilterId = 'all';
  visibleTodos: Todo[] = [];
  stats: TodoStats = { total: 0, remaining: 0, completed: 0 };
  readonly filters = FILTERS;

  constructor(private readonly todoService: TodoService) {
    this.refresh();
  }

  addTodo(): void {
    this.error = validateText(this.newText);

    if (this.error !== '') {
      return;
    }

    this.todoService.add(this.newText);
    this.newText = '';
    this.refresh();
  }

  toggleTodo(id: number): void {
    this.todoService.toggle(id);
    this.refresh();
  }

  removeTodo(id: number): void {
    this.todoService.remove(id);
    this.refresh();
  }

  setFilter(filterId: FilterId): void {
    this.activeFilter = filterId;
    this.refresh();
  }

  trackById(index: number, todo: Todo): number {
    return todo.id;
  }

  private refresh(): void {
    this.visibleTodos = this.todoService.getVisible(this.activeFilter);
    this.stats = this.todoService.getStats();
  }
}
