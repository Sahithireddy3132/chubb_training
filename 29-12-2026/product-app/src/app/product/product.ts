import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product';

export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    thumbnail: string;
}

@Component({
    imports: [RouterLink],
    selector: 'app-product',
    styleUrl: './product.css',
    templateUrl: './product.html',
})
export class Products implements OnInit {

    productService = inject(ProductService);

    products = signal<Product[]>([]);

    errorMessage = signal('');

    ngOnInit() {
        this.loadProducts();
    }

    loadProducts() {
        this.productService.getProducts().subscribe({
            next: (data) => {
                this.products.set(data);
                this.errorMessage.set('');

                console.log(this.products());
            },
            error: () => {
                this.errorMessage.set('Unable to load products.');
            }
        });
    }
}