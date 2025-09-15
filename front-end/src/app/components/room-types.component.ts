import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoomTypeService } from '../services/room-type.service';
import { RoomType } from '../models/room-type.model';

@Component({
  selector: 'app-room-types',
  template: `
  <div>
    <h4>Room Types</h4>
    <button class="btn btn-success mb-2" (click)="create()">New Room Type</button>
    <table class="table table-bordered table-sm">
      <thead><tr><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let rt of types">
          <td>{{rt.name}}</td><td>{{rt.description}}</td>
          <td>
            <button class="btn btn-sm btn-primary me-1" (click)="edit(rt)">Edit</button>
            <button class="btn btn-sm btn-danger" (click)="remove(rt)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class RoomTypesComponent implements OnInit {
  types: RoomType[] = [];
  constructor(private svc: RoomTypeService, private router: Router) {}
  ngOnInit(){ this.load(); }
  load(){ this.svc.list().subscribe(r=>this.types=r, e=>console.error(e)); }
  create(){ this.router.navigate(['/room-types/new']); }
  edit(rt: RoomType){ this.router.navigate(['/room-types',rt.id,'edit']); }
  remove(rt: RoomType){ if(confirm('Delete?')) this.svc.delete(rt.id!).subscribe(()=>this.load()); }
}
