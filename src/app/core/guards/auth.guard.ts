import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { STORAGE_KEYS } from '../constansts/storage.constants';
import { APP_ROUTES } from '../constansts/route-constants';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const session = sessionStorage.getItem(STORAGE_KEYS.AUTH);

  if (session) {
    return true;
  }

  return router.createUrlTree([APP_ROUTES.AUTH, APP_ROUTES.LOGIN]);
};
