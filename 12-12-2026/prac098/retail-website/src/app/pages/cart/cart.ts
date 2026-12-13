
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Cart as CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartService = inject(CartService);
  router = inject(Router);

  get cartItems() {
    return this.cartService.getCartItems();
  }

  increment(productId: number) {
    this.cartService.increment(productId);
  }

  decrement(productId: number) {
    this.cartService.decrement(productId);
  }

  get totalPrice() {
    return this.cartService.getTotalPrice();
  }

  proceedToPay() {
    this.router.navigate(['/payment']);
  }

  goBack() {
    this.router.navigate(['/products']);
  }

}
