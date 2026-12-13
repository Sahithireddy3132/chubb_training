import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';  
import { Cart } from './pages/cart/cart';
import { Payment } from './pages/payment/payment';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'products', component: Products },
    { path: 'products/:id', component: ProductDetails },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'cart', component: Cart },
    { path: 'payment', component: Payment }
];
