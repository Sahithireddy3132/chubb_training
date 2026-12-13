import { Routes } from '@angular/router';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';
import { About } from './about/about';
import { Notfound } from './notfound/notfound';
import { Home } from './home/home';

export const routes: Routes = [
    //{ path: '', component: Home },
    { path: 'about', component: About },
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'products', component: ProductList },

  { path: 'product-details/:id/:name', component: ProductDetails },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'product-details', component: ProductDetails },
    { path: '**', component: Notfound }
];
