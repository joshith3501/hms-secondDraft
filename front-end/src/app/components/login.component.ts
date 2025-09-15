import { Component } from '@angular/core';
import { AuthService } from '../core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
  <div class="card p-3" style="max-width:480px;margin:auto">
    <h4>Login</h4>
    <form (ngSubmit)="doLogin()" #f="ngForm">
      <div class="mb-2">
        <label class="form-label">Username</label>
        <input name="username" [(ngModel)]="username" class="form-control" required />
      </div>
      <div class="mb-2">
        <label class="form-label">Password</label>
        <input type="password" name="password" [(ngModel)]="password" class="form-control" required />
      </div>
      <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
      <button class="btn btn-primary">Login</button>
    </form>
  </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  doLogin() {
    this.error = '';
    this.auth.login(this.username, this.password).subscribe({
      next: (res:any) => {
        this.auth.setToken(res.token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error(err);
        this.error = err?.error?.message || 'Login failed';
      }
    });
  }
}
