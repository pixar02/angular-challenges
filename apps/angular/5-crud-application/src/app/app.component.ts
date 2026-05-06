import { Component, inject, OnInit, signal } from '@angular/core';
import { randText } from '@ngneat/falso';
import { Todo } from '../model/todo';
import { TodoComponent } from './todo.component';
import { TodoService } from './TodoService';

@Component({
  imports: [TodoComponent],
  selector: 'app-root',
  template: `
    <div>
      @for (todo of todos(); track todo.id) {
        <app-todo
          [todo]="todo"
          (delete)="delete(todo.id)"
          (update)="update(todo.id)" />
      }
    </div>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  private service = inject(TodoService);

  todos = signal<Todo[]>([]);

  ngOnInit(): void {
    this.service.getAllTodo().subscribe((todos) => {
      this.todos.set(todos);
    });
  }

  delete(id: number) {
    this.service.deleteTodo(id).subscribe(() => {
      this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
    });
  }

  update(id: number) {
    this.service.updateTodo(id, randText()).subscribe((updatedTodo) => {
      this.todos.update((todos) =>
        todos.map((todo) => (todo.id === id ? updatedTodo : todo)),
      );
    });
  }
}
