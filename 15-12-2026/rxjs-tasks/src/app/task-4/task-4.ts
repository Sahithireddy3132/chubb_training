import { Component } from '@angular/core';
import { interval } from 'rxjs/internal/observable/interval';
import { map } from 'rxjs/internal/operators/map';
import { take } from 'rxjs/internal/operators/take';

@Component({
  imports: [],
  selector: 'app-task-4',
  styleUrl: './task-4.css',
  templateUrl: './task-4.html',
})
export class Task4 {
  startObservable() {
    let observable = interval(1000);
    observable.pipe(
      map(value => (value+1) * 5),
      take(10)
    ).subscribe({
      next: value => console.log(value),
      complete: () => console.log('Completed')
    });
  }
}
