import { Component, inject } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  productName: string = 'Sample Product';
  price: number = 2000;
  discountPercentage: number = 0;
  discountService= inject(Discount);
  finalPrice: number = 0;

  calculateFinalPrice() {
    this.discountPercentage = this.discountService.getDiscountPercentage();
    this.finalPrice = this.price - (this.price * this.discountPercentage) / 100;
  }
}
