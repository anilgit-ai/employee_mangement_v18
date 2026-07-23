import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { Observable, map, tap } from 'rxjs';

import { LoginRequest } from '../models/login-request.model';
import { User } from '../models/user.model';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../../core/constansts/api-endpoints.constants';
import { STORAGE_KEYS } from '../../../core/constansts/storage.constants';
import { APP_ROUTES } from '../../../core/constansts/route-constants';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly currentUser = signal<User | null>(null);

  login(credentials: LoginRequest): Observable<User> {
    return this.http
      .get<User[]>(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`, {
        params: {
          username: credentials.username,
          password: credentials.password,
        },
      })
      .pipe(
        map((users) => {
          if (users.length === 0) {
            throw new Error('Invalid username or password');
          }

          return users[0];
        }),

        tap((user) => {
          const token = crypto.randomUUID();

          sessionStorage.setItem(
            STORAGE_KEYS.AUTH,
            JSON.stringify({
              token,
              user,
            }),
          );

          this.currentUser.set(user);
        }),
      );
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEYS.AUTH);

    this.currentUser.set(null);

    this.router.navigate([APP_ROUTES.LOGIN]);
  }
}
