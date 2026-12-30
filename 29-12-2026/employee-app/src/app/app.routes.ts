import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { NotFound } from './not-found/not-found';
import { Employees } from './employees/employees';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'employee', component: Employees },
    { path: 'contact', component: Contact },
    { path: '**', component: NotFound }
];