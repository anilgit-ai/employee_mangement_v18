import { Routes } from '@angular/router';

import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { APP_ROUTES } from './core/constansts/route-constants';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: `${APP_ROUTES.AUTH}/${APP_ROUTES.LOGIN}`,
    pathMatch: 'full',
  },

  {
    path: APP_ROUTES.AUTH,
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: APP_ROUTES.APP,
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: APP_ROUTES.DASHBOARD,
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then(
            (m) => m.DASHBOARD_ROUTES,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: `${APP_ROUTES.AUTH}/${APP_ROUTES.LOGIN}`,
  },
];
