import { Component } from '@angular/core';
import { interval, map, take, filter } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-task-5',
  styleUrl: './task-5.css',
  templateUrl: './task-5.html',
})
export class Task5 {
  startObservable() {
    let observable = interval(1000);
    observable.pipe(
      filter(value => value % 2 != 0),
      map(value => value * value),
      take(5)
    ).subscribe({
      next: value => console.log(value),
      complete: () => console.log('Completed')
    });
  }
}
