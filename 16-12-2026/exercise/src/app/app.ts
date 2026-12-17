import { Component, signal } from '@angular/core';
import { TaskDemo } from './task-demo/task-demo';

@Component({
  imports: [TaskDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercise');
}
