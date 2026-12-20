import { CanActivateFn } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core/primitives/di';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (auth.isLoggedIn()) {
    return true
  }

  return router.createUrlTree(['/login']);
};
