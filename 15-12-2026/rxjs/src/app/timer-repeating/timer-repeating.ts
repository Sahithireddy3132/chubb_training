import { Component, OnDestroy } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-timer-repeating',
  imports: [],
  templateUrl: './timer-repeating.html',
  styleUrl: './timer-repeating.css'
})
export class TimerRepeating implements OnDestroy {

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    console.log('Started');

    this.subscription = timer(3000, 1000).subscribe({

      next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

      error: err => console.log('Error:', err),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}