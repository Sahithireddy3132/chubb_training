import { Routes } from '@angular/router';
import { Products } from './product/product';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    { path: '', component: Products },
    { path: 'products', component: Products },
    { path: 'products/:id', component: ProductDetails }
];
