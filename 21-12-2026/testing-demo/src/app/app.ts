import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Temperature } from './temperature/temperature';
import { Counter } from './counter/counter';
import { Payroll } from './payroll/payroll';
import { Product } from './product/product';

@Component({
  imports: [RouterOutlet, Counter, Temperature, Payroll, Product],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('testing-demo');
}
