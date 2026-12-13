
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Cart as CartService } from '../../services/cart';

@Component({
  selector: 'app-payment',
  imports: [],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {

  cartService = inject(CartService);
  router = inject(Router);

  paymentDone = false;

  get cartItems() {
    return this.cartService.getCartItems();
  }

  get totalPrice() {
    return this.cartService.getTotalPrice();
  }

  payNow() {
    this.paymentDone = true;
  }

  goHome() {
    this.router.navigate(['/']);
  }

}
