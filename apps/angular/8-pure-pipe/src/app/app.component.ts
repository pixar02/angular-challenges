import { Component } from '@angular/core';
import { PersonPipe } from './person.pipe';

@Component({
  selector: 'app-root',
  template: `
    @for (name of persons; track name) {
      {{ name | person: $index }}
    }
  `,
  imports: [PersonPipe],
})
export class AppComponent {
  persons = ['toto', 'jack'];

  heavyComputation(name: string, index: number) {
    // very heavy computation
  }
}
