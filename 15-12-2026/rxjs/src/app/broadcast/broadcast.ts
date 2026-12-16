import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-broadcast',
  styleUrl: './broadcast.css',
  templateUrl: './broadcast.html',
})
export class Broadcast {
   startObservable() {

    //subject to broadcast values to multiple subscribers

    //here subject act as both publiasher and subscriber (multicasting)
    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.next(10);
    subject.next(20);

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(30);
    subject.next(40);

    subject.complete();

  }

}

