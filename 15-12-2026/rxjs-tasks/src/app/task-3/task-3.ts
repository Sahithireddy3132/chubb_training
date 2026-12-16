import { Component } from '@angular/core';
import { take } from 'rxjs/operators';
import { interval } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-task-3',
  styleUrl: './task-3.css',
  templateUrl: './task-3.html',
})
export class Task3 {
  startObservable() {
    let observable= interval(1000);
    observable.pipe(
      take(10)
    ).subscribe({
      next: value => console.log(value),
      complete: () => console.log('Completed')
    });
  }
}
