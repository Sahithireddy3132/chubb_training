import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../product/product';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:5089/api/products';

    getProducts() {
        return this.http.get<Product[]>(this.apiUrl);
    }

    getProduct(id: number) {
        return this.http.get<Product>(`${this.apiUrl}/${id}`);
    }

    addProduct(product: Product) {
        return this.http.post<Product>(this.apiUrl, product);
    }

    updateProduct(id: number, product: Product) {
        return this.http.put<void>(`${this.apiUrl}/${id}`, product);
    }

    deleteProduct(id: number) {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}