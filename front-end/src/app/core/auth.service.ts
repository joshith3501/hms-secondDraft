import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'hotel_token';
  private userKey = 'hotel_user';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string) {
    const url = `${environment.apiBase}/users-service/auth/login`;
    return this.http.post<{token: string}>(url, { username, password });
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      localStorage.setItem(this.userKey, JSON.stringify({ username: payload.sub, roles: payload.roles, userId: payload.userId }));
    } catch(e) {}
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUser() {
    const s = localStorage.getItem(this.userKey);
    return s ? JSON.parse(s) : null;
  }

  getUsername(): string|null {
    const u = this.getUser();
    return u?.username ?? null;
  }

  getRoles(): string|string[]|null {
    const u = this.getUser();
    return u?.roles ?? null;
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.router.navigate(['/login']);
  }
}
