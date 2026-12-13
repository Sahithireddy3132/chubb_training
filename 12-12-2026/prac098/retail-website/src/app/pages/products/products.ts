
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../services/product';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-products',
  imports: [RouterLink, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  productService = inject(Product);
  cartService = inject(Cart);
  router = inject(Router);

  searchText = '';

  products = this.productService.getProducts();

  get filteredProducts() {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // Get quantity of a particular product
  getQuantity(productId: number) {

    const item = this.cartService.getCartItems().find(
      item => item.product.id === productId
    );

    return item ? item.quantity : 0;

  }

  // Add product to cart
  addToCart(productId: number) {
    this.cartService.addToCart(productId);
  }

  // Increase quantity
  increment(productId: number) {
    this.cartService.increment(productId);
  }

  // Decrease quantity
  decrement(productId: number) {
    this.cartService.decrement(productId);
  }

  // Navigate to cart
  goToCart() {
    this.router.navigate(['/cart']);
  }

}
