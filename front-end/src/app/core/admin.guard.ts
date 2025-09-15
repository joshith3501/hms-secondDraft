import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}
  canActivate(): boolean {
    const roles = this.auth.getRoles();
    if (!roles) { this.router.navigate(['/login']); return false; }
    if (Array.isArray(roles) && roles.includes('ROLE_ADMIN')) return true;
    if (typeof roles === 'string' && roles.includes('ADMIN')) return true;
    this.router.navigate(['/']);
    return false;
  }
}
