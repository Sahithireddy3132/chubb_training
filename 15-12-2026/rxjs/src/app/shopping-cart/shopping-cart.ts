import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

@Component({
  imports: [AsyncPipe],
  selector: 'app-shopping-cart',
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {

  cartCount = new BehaviorSubject<number>(0);

  user1: Observable<number> | null = null;
  user2: Observable<number> | null = null;

  addProduct() {
    this.cartCount.next(this.cartCount.value + 1);
  }

  removeProduct() {
    if (this.cartCount.value > 0) {
      this.cartCount.next(this.cartCount.value - 1);
    }
  }

  subscribeUser1() {
    this.user1 = this.cartCount.asObservable();
  }

  subscribeUser2() {
    this.user2 = this.cartCount.asObservable();
  }

  resetDemo() {
    this.cartCount.next(0);
    this.user1 = null;
    this.user2 = null;
  }

}