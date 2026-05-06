import { Component, input, output } from '@angular/core';
import { Todo } from '../model/todo';

@Component({
  selector: 'app-todo',
  template: `
    <div>
      {{ todo().title }}
      <button (click)="update.emit(todo().id)">Update</button>
      <button (click)="delete.emit(todo().id)">Delete</button>
    </div>
  `,
})
export class TodoComponent {
  todo = input.required<Todo>();

  update = output<number>();
  delete = output<number>();
}
