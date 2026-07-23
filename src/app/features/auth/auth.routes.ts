import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { APP_ROUTES } from '../../core/constansts/route-constants';

export const AUTH_ROUTES: Routes = [
  {
    path: APP_ROUTES.LOGIN,
    title: 'login | Employee Management',
    component: LoginComponent,
  },
];
