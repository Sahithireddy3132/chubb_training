import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';
import { CurrencyPipe } from '@angular/common'

@Component({
  imports: [RouterOutlet, GradePipe, FileSizePipe, DiscountPipe, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  score = 95;
  fileSize = 2048;
  price = 1000;
  discountPercentage = 10;
}
