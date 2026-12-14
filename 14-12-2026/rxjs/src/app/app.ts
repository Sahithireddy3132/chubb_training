import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsPractice } from './rxjs-practice/rxjs-practice';

@Component({
  imports: [RouterOutlet, RxjsPractice],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs');
}
