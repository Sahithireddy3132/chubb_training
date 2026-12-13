
import { Injectable, inject } from '@angular/core';
import { Product } from './product';

type ProductItem = ReturnType<Product['getProducts']>[number];

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Cart {

  productService = inject(Product);

  cartItems: CartItem[] = [];

  // Add product to cart
  addToCart(productId: number) {

    const product = this.productService.getProductById(productId);

    if (!product) {
      return;
    }

    const existingItem = this.cartItems.find(
      item => item.product.id === productId
    );

    if (existingItem) {

      existingItem.quantity++;

    } else {

      this.cartItems.push({
        product: product,
        quantity: 1
      });

    }

  }

  // Increase quantity
  increment(productId: number) {

    const item = this.cartItems.find(
      item => item.product.id === productId
    );

    if (item) {
      item.quantity++;
    }

  }

  // Decrease quantity
  decrement(productId: number) {

    const item = this.cartItems.find(
      item => item.product.id === productId
    );

    if (item) {

      item.quantity--;

      if (item.quantity === 0) {

        this.cartItems = this.cartItems.filter(
          item => item.product.id !== productId
        );

      }

    }

  }

  // Get all cart items
  getCartItems() {
    return this.cartItems;
  }

  // Get total quantity
  getTotalQuantity() {

    return this.cartItems.reduce(
      (total, item) => total + item.quantity, 0
    );

  }

  // Get total price
  getTotalPrice() {

    return this.cartItems.reduce(
      (total, item) => total + (item.product.price * item.quantity), 0
    );

  }

}
