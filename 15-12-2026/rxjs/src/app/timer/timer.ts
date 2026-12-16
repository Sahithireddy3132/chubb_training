import { Component } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-timer',
  imports: [],
  templateUrl: './timer.html',
  styleUrl: './timer.css'
})
export class Timer {

  subscription?: Subscription;

  startObservable() {

  console.log('Started');

  this.subscription = timer(5000).subscribe({

    next: value => console.log('Timer fired:', value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}