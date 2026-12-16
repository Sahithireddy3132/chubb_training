
import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-count-down',
  imports: [],
  templateUrl: './count-down.html',
  styleUrl: './count-down.css'
})
export class CountDown implements OnDestroy {

  remainingTime = signal(10);

  status = signal('Ready to start');

  subscription?: Subscription;

  startTimer() {

    if (this.subscription && !this.subscription.closed) {
      return;
    }

    if (this.remainingTime() === 0) {
      return;
    }

    this.status.set('Timer running');

    this.subscription = interval(1000).subscribe(() => {

      this.remainingTime.update(time => time - 1);

      if (this.remainingTime() === 0) {

        this.subscription?.unsubscribe();
        this.subscription = undefined;

        this.status.set("Time's up!");

      }

    });

  }

  stopTimer() {

    this.subscription?.unsubscribe();
    this.subscription = undefined;

    if (this.remainingTime() > 0) {
      this.status.set('Timer stopped');
    }

  }

  resetTimer() {

    this.stopTimer();

    this.remainingTime.set(10);
    this.status.set('Ready to start');

  }

  formatTime() {
    return '00:' + String(this.remainingTime()).padStart(2, '0');
  }

  ngOnDestroy() {

    this.subscription?.unsubscribe();

  }

}
