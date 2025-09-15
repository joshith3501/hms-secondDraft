import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  template: `
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4>Users</h4>
      <button class="btn btn-success" (click)="create()">New User</button>
    </div>
    <table class="table table-sm">
      <thead><tr><th>Username</th><th>Name</th><th>Email</th><th>Role</th><th>Active</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let u of users">
          <td>{{u.username}}</td>
          <td>{{u.name}}</td>
          <td>{{u.email}}</td>
          <td>{{u.role}}</td>
          <td>{{u.active}}</td>
          <td>
            <button class="btn btn-sm btn-primary me-1" (click)="edit(u)">Edit</button>
            <button class="btn btn-sm btn-warning me-1" (click)="toggleActive(u)">{{ u.active ? 'Deactivate' : 'Activate' }}</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  constructor(private svc: UserService, private router: Router) {}
  ngOnInit() { this.load(); }
  load(){ this.svc.list().subscribe(r=>this.users=r, e=>console.error(e)); }
  create(){ this.router.navigate(['/users/new']); }
  edit(u: User){ this.router.navigate(['/users', u.id, 'edit']); }
  toggleActive(u: User){ this.svc.setActive(u.id!, !u.active).subscribe(()=>this.load()); }
}
