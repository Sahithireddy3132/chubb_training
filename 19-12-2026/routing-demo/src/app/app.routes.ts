// import { Routes } from '@angular/router';
// import { Employees } from './employees/employees';

// export const routes: Routes = [
//   { path: 'employees', component: Employees }
// ];

// Nested routes for employees 

// import { Routes } from '@angular/router';
// import { Employees } from './employees/employees';
// import { EmployeeList } from './employee-list/employee-list';
// import { AddEmployee } from './add-employee/add-employee';
// import { EmployeeReports } from './employee-reports/employee-reports';

// export const routes: Routes = [

//   {
//     path: 'employees',
//     component: Employees,

//     children: [
//       { path: 'list', component: EmployeeList },
//       { path: 'add', component: AddEmployee },
//       { path: 'reports', component: EmployeeReports },
//       { path: '', redirectTo: 'list', pathMatch: 'full' }
//     ]
//   },

//   { path: '', redirectTo: 'employees', pathMatch: 'full' }

// ];




// Eager and Lazy Loading Example

// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Payroll } from './payroll/payroll';
// import { Reports } from './reports/reports';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'payroll', component: Payroll },

//   { path: 'reports', component: Reports }

// ];


// import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { Login } from './login/login';
// import { authGuard } from './auth-guard';
// import { reportsResolver } from './reports-resolver';

// export const routes: Routes = [

//   { path: '', component: Home },

//   { path: 'login', component: Login },

//   {
//     path: 'payroll',
//     canActivate: [authGuard],
//     loadComponent: () =>
//       import('./payroll/payroll').then(m => m.Payroll)
//   },

//   {
//     path: 'reports',

//     loadComponent: () =>
//       import('./reports/reports').then(m => m.Reports),

//     resolve: {
//       reportData: reportsResolver
//     }
//   }

// ];



// Admin and Access Denied Routes
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { reportsResolver } from './reports-resolver';
import { Admin } from './admin/admin';
import { AccessDenied } from './access-denied/access-denied';
import { adminGuard } from './admin-guard';

export const routes: Routes = [

  { path: '', component: Home },

  { path: 'login', component: Login },

  {
    path: 'payroll',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./payroll/payroll').then(m => m.Payroll)
  },

  {
    path: 'reports',

    loadComponent: () =>
      import('./reports/reports').then(m => m.Reports),

    resolve: {
      reportData: reportsResolver
    }
  },

  {
  path: 'admin',
  component: Admin,
  canActivate: [adminGuard]
  },

  {
    path: 'access-denied',
    component: AccessDenied
  }

];