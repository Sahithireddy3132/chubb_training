import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Policies } from './policies/policies';
import { PolicyDetails } from './policy-details/policy-details';
import { NotFound } from './not-found/not-found';
import { About } from './about/about';

export const routes: Routes = [

    { path: '', redirectTo: 'home', pathMatch: 'full' },

    { path: 'home', component: Home },

    { path: 'policies', component: Policies },

    { path: 'policy-details/:id', component: PolicyDetails },

    { path: 'about', component: About },

    { path: '**', component: NotFound }

];