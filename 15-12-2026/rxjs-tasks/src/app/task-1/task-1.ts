import { Component } from '@angular/core';
import { interval, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  imports: [],
  selector: 'app-task-1',
  styleUrl: './task-1.css',
  templateUrl: './task-1.html',
})
export class Task1 {

  startObservable() {

    let observable=of(10,20,30,40,50);
    observable.pipe(
      map(value => value * value)
    ).subscribe(value => console.log(value));
  }
}
