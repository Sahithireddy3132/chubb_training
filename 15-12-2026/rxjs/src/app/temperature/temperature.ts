import { Component } from '@angular/core';
import { Observable, Subscription, of } from 'rxjs';

@Component({
  selector: 'app-temperature',
  imports: [],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    //Here, this is using interval
    // let observable = new Observable<number>(subscriber => {

    //   let timer = setInterval(() => {

    //     let temperature = Math.floor(Math.random() * 15) + 20;

    //     subscriber.next(temperature);

    //   }, 1000);

    //   return () => {
    //     clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
    //     console.log('Sensor stopped');
    //   };

    // });


    

    //using of
    let observable = of(10, 20, 30, 40); // next and complete will be called immediately after subscription

    this.subscription = observable.subscribe({

      next: temperature => {
        console.log('Temperature:', temperature);
      },

      error: err => {
        console.log('Error:', err);
      },

      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

}