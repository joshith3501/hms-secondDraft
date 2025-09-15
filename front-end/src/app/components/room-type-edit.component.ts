import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomTypeService } from '../services/room-type.service';
import { RoomType } from '../models/room-type.model';

@Component({
  selector: 'app-room-type-edit',
  template: `
  <div class="card p-3" style="max-width:600px;margin:auto">
    <h4>{{ id ? 'Edit Room Type' : 'Create Room Type' }}</h4>
    <form (ngSubmit)="save()" #f="ngForm">
      <div class="mb-2"><label>Name</label><input class="form-control" [(ngModel)]="model.name" name="name" required></div>
      <div class="mb-2"><label>Description</label><input class="form-control" [(ngModel)]="model.description" name="description"></div>
      <button class="btn btn-primary">Save</button>
    </form>
  </div>
  `
})
export class RoomTypeEditComponent implements OnInit {
  id?: number; model: RoomType = { name:'', description:'' };
  constructor(private svc: RoomTypeService, private route: ActivatedRoute, private router: Router) {
    const idp=this.route.snapshot.paramMap.get('id'); if(idp) this.id=Number(idp);
  }
  ngOnInit(){ if(this.id){ this.svc.get(this.id).subscribe(rt=>this.model=rt, e=>console.error(e)); } }
  save(){ if(this.id){ this.svc.update(this.id,this.model).subscribe(()=>this.router.navigate(['/room-types'])); } else { this.svc.create(this.model).subscribe(()=>this.router.navigate(['/room-types'])); } }
}
