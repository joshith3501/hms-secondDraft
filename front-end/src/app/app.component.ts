import { Component } from '@angular/core';
import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  template: `
  <div class="container">
    <nav class="navbar navbar-expand-lg navbar-light bg-light mb-3 rounded p-2">
      <a class="navbar-brand" routerLink="/">HotelApp</a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><a class="nav-link" routerLink="/">Home</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/hotels">Hotels</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/bookings">Bookings</a></li>

          <!-- Admin-only links -->
          <li *ngIf="isAdmin()" class="nav-item"><a class="nav-link" routerLink="/users">Users</a></li>
          <li *ngIf="isAdmin()" class="nav-item"><a class="nav-link" routerLink="/room-types">Room Types</a></li>
        </ul>

        <div class="d-flex">
          <div *ngIf="!auth.isLoggedIn()">
            <a class="btn btn-primary" routerLink="/login">Login</a>
          </div>
          <div *ngIf="auth.isLoggedIn()" class="d-flex align-items-center">
            <span class="me-2">{{ auth.getUsername() }}</span>
            <button class="btn btn-outline-secondary btn-sm" (click)="auth.logout()">Logout</button>
          </div>
        </div>
      </div>
    </nav>
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent {
  constructor(public auth: AuthService) {}

  isAdmin(): boolean {
  const roles = this.auth.getRoles();
  if (!roles) return false;
  if (Array.isArray(roles) && roles.includes('ROLE_ADMIN')) return true;
  if (typeof roles === 'string' && roles.includes('ADMIN')) return true;
  return false;
}

}
