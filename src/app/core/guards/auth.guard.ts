import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthStore } from '../store/auth.store';

export const authGuard = (): boolean | UrlTree => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  /* Si estás autenticado, te dejo pasar */
  if (authStore.isAuthenticated()) {
    return true;
  }

  /* En caso contrario te mando al login */
  return router.createUrlTree(['/login']);
};
