import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Task1 } from './task-1/task-1';
import { Task2 } from './task-2/task-2';
import { Task3 } from './task-3/task-3';
import { Task4 } from './task-4/task-4';
import { Task5 } from './task-5/task-5';
@Component({
  imports: [RouterOutlet, Task1, Task2, Task3, Task4, Task5],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs-tasks');
}
