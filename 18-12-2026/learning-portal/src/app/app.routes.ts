import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AllCourses } from './all-courses/all-courses';
import { CloudCourses } from './cloud-courses/cloud-courses';
import { DevelopmentCourses } from './development-courses/development-courses';
import { DatabaseCourses } from './database-courses/database-courses';
import { authGuard } from './auth-guard';
import { Profile } from './profile/profile';
import { Progress } from './progress/progress';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'courses', 
    loadComponent: () => import('./courses/courses').then(m => m.Courses),
    children: [
      { path: 'all-courses', component: AllCourses },
      { path: 'development-courses', component: DevelopmentCourses },
      { path: 'cloud-courses', component: CloudCourses },
      { path: 'database-courses', component: DatabaseCourses },
      { path: '', redirectTo: 'all-courses', pathMatch: 'full' }
    ]
    },
  { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
  { path: 'dashboard', 
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    children: [
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
    },
];
