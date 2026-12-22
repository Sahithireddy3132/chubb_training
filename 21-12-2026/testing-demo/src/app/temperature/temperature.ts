import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  temperature = signal(24);

  increase() {
    if(this.temperature() < 30) {
      this.temperature.update(value => value + 1);
    }
  }

  decrease() {
    if(this.temperature() > 16) {
      this.temperature.update(value => value - 1);
    }
  }

  reset() {
    this.temperature.set(24);
  }
}
