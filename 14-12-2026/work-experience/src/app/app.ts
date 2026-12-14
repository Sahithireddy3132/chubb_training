import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeWork } from './employee-work/employee-work';

@Component({
  imports: [RouterOutlet, EmployeeWork],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('work-experience');
}
