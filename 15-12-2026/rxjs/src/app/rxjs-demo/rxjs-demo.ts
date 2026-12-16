import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-rxjs-demo',
  styleUrl: './rxjs-demo.css',
  templateUrl: './rxjs-demo.html',
})
export class RxjsDemo {
    startObservable() {
  
      console.log('Step 1: Creating Observable');
  
      let observable = new Observable<number>(subscriber => {
  
        console.log('Step 3: Observable started');
  
        subscriber.next(10);
        subscriber.next(20);
        subscriber.next(30);
        subscriber.next(40);
  
        subscriber.complete(); // after this, no data can be pushed to the subscriber
  
        subscriber
  
      });
  
      console.log('Step 2: Subscribing');
  
      observable.subscribe(value => {
        console.log('Received:', value);
      });
  
      console.log('Step 4: Finished');
      //if there is no subscriber, the observable won't emit any values [ as observable is lazy ]
  
    }
  
  }