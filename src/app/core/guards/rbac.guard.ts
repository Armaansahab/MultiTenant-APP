import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-rbac.service';
import { inject } from '@angular/core';

/**
 * Auth Guard - Protect routes if user is not logged in
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();

  if (user) {
    return true;
  }

  // Redirect to login
  router.navigate(['/login']);
  return false;
};

/**
 * Role Guard - Restrict admin-only routes
 */
@Injectable({
  providedIn: 'root'
})
export class RoleGuard {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const user = this.authService.getCurrentUser();

    if (user && this.authService.isAdmin()) {
      return true;
    }

    // Redirect to dashboard or show unauthorized
    this.router.navigate(['/dashboard']);
    return false;
  }
}

/**
 * Functional role guard for admin only
 */
export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAdmin()) {
    return true;
  }

  // Redirect to dashboard
  router.navigate(['/dashboard']);
  return false;
};
