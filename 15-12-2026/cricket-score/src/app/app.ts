import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cricket } from './cricket/cricket';

@Component({
  imports: [RouterOutlet, Cricket],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cricket-score');
}
