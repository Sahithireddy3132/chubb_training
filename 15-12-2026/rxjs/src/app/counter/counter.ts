
import { Component, signal } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {

  counter = signal(0);

  subscription?: Subscription;

  startCounter() {

    // Avoid starting multiple counters simultaneously
    this.stopCounter();

    let observable = new Observable<number>(subscriber => {

      console.log('Observable Started');

      const timers = [
        setTimeout(() => {
          subscriber.next(10);
        }, 1000),

        setTimeout(() => {
          subscriber.next(20);
        }, 2000),

        setTimeout(() => {
          subscriber.next(30);
        }, 3000),

        setTimeout(() => {
          subscriber.next(40);
          subscriber.complete();
        }, 4000)
      ];

      // Clear pending timers if unsubscribed
      return () => {
        timers.forEach(timer => clearTimeout(timer));
      };

    });

    this.subscription = observable.subscribe(value => {
      this.counter.set(value);
      console.log('Received:', value);
    });

  }

  stopCounter() {
    this.subscription?.unsubscribe();
    this.subscription = undefined;
  }

  resetCounter() {
    this.stopCounter();
    this.counter.set(0);
  }

}
