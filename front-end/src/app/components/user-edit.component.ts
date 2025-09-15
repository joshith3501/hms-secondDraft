import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user-edit',
  template: `
  <div class="card p-3" style="max-width:600px;margin:auto">
    <h4>{{ id ? 'Edit User' : 'Create User' }}</h4>
    <form (ngSubmit)="save()" #f="ngForm">
      <div class="mb-2"><label>Username</label><input class="form-control" [(ngModel)]="model.username" name="username" required></div>
      <div class="mb-2"><label>Name</label><input class="form-control" [(ngModel)]="model.name" name="name"></div>
      <div class="mb-2"><label>Email</label><input class="form-control" [(ngModel)]="model.email" name="email"></div>
      <div class="mb-2"><label>Role</label>
        <select class="form-select" [(ngModel)]="model.role" name="role">
          <option>ROLE_USER</option><option>ROLE_ADMIN</option>
        </select>
      </div>
      <div *ngIf="!id" class="mb-2"><label>Password</label><input type="password" class="form-control" [(ngModel)]="model.password" name="password" required></div>
      <div class="d-flex justify-content-end"><button class="btn btn-primary">Save</button></div>
    </form>
  </div>
  `
})
export class UserEditComponent implements OnInit {
  id?: number;
  model: User = { username:'', name:'', email:'', role:'ROLE_USER', active:true };
  constructor(private svc: UserService, private route: ActivatedRoute, private router: Router) {
    const idp = this.route.snapshot.paramMap.get('id'); if(idp) this.id = Number(idp);
  }
  ngOnInit(){ if(this.id){ this.svc.list().subscribe(users=>{ const u = users.find(x=>x.id===this.id); if(u) this.model = u; }); } }
  save(){ if(this.id){ this.svc.update(this.id,this.model).subscribe(()=>this.router.navigate(['/users'])); } else { this.svc.create(this.model).subscribe(()=>this.router.navigate(['/users'])); } }
}
