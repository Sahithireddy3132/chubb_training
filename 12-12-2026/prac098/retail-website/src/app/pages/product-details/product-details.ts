import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../services/product';
import { RouterLink } from '@angular/router';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  route = inject(ActivatedRoute);
  router = inject(Router);

  productService = inject(Product);

  productId = Number(this.route.snapshot.paramMap.get('id'));

  product = this.productService.getProductById(this.productId);

  cartService = inject(Cart);

  addToCart() {
  this.cartService.addToCart(this.productId);
  this.router.navigate(['/cart']);
}

  goBack() {
    this.router.navigate(['/products']);
  }

}