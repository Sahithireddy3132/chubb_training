import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map, filter, take } from 'rxjs/operators';

@Component({
  imports: [],
  selector: 'app-rxjs-operators',
  styleUrl: './rxjs-operators.css',
  templateUrl: './rxjs-operators.html',
})
export class RxjsOperators {
  //take operator
  // startObservable() {

  //   interval(1000).pipe(

  //     take(5)

  //   ).subscribe({

  //     next: value => console.log(value),

  //     complete: () => console.log('Completed')

  //   });

  // }

  

  //RxJS operators: map, filter, and take
  startObservable() {

    interval(1000).pipe(

      map(value => value * 10),

      filter(value => value > 20),

      take(5)

    ).subscribe({

      next: value => console.log(value),

      complete: () => console.log('Completed')

    });

  }


}
