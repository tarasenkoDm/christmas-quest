import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * AuthGuard protects routes that require authentication.
 *
 * Redirects guests (not logged in) to the welcome page (`/`).
 * Used on `/quest/*` and `/admin/*` routes.
 */
export const AuthGuard: () => (boolean | UrlTree) = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }

  return router.parseUrl('/');
};
