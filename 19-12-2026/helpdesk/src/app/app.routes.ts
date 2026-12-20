import { Routes } from '@angular/router';
import { Home } from './home/home';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
        canActivate: [authGuard],
        children: [
            { path: 'tickets', loadComponent: () => import('./tickets/tickets').then(m => m.Tickets),
                children: [
                    { path: 'all', loadComponent: () => import('./all-tickets/all-tickets').then(m => m.AllTickets) },
                    { path: 'low', loadComponent: () => import('./low-tickets/low-tickets').then(m => m.LowTickets) },
                    { path: 'medium', loadComponent: () => import('./medium-tickets/medium-tickets').then(m => m.MediumTickets) },
                    { path: 'high', loadComponent: () => import('./high-tickets/high-tickets').then(m => m.HighTickets) },
                    { path: '', redirectTo: 'all', pathMatch: 'full' }
                ]
             },
            { path: 'view-tickets/:id', loadComponent: () => import('./view-tickets/view-tickets').then(m => m.ViewTickets) },
            { path: 'summary', loadComponent: () => import('./summary/summary').then(m => m.Summary) },
            { path: '', redirectTo: 'tickets', pathMatch: 'full' }
        ]
     },
    { path: 'admin', loadComponent: () => import('./admin/admin').then(m => m.Admin),
        canActivate: [adminGuard] 
    },
    { path: 'access-denied', loadComponent: () => import('./access-denied/access-denied').then(m => m.AccessDenied) },
    { path: 'user', loadComponent: () => import('./user/user').then(m => m.User) },
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
];
