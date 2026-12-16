import { Component } from '@angular/core';
import { filter } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-task-2',
  styleUrl: './task-2.css',
  templateUrl: './task-2.html',
})
export class Task2 {
  startObservable() {
    let observable = of(10000,40000,80000,160000,30000,70000);
    observable.pipe(
      filter(value => value > 50000)
    ).subscribe(value => console.log(value));
  }
}
