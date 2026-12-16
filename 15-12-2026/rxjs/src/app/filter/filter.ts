
import { Component } from '@angular/core';
import { of, filter } from 'rxjs';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.html',
  styleUrl: './filter.css'
})
export class Filter {
  startObservable() {

    let observable = of(10, 15, 20, 25, 30, 35);

    observable.pipe(

      filter(value => value % 2 === 0)

    ).subscribe(value => {

      console.log(value);

    });

  }

}
