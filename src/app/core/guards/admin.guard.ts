import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * AdminGuard protects admin-only routes.
 *
 * Redirects non-admin users to the welcome page (`/`).
 * Used on `/admin/*` routes.
 */
export const AdminGuard: () => (boolean | UrlTree) = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAdmin()) {
    return true;
  }

  return router.parseUrl('/');
};
