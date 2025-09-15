import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../services/room.service';
import { Room } from '../models/room.model';

@Component({
  selector: 'app-room-edit',
  template: `
  <div class="card p-3" style="max-width:600px;margin:auto">
    <h4>{{ id ? 'Edit Room' : 'Create Room' }}</h4>
    <form (ngSubmit)="save()" #f="ngForm">
      <div class="mb-2"><label>Room Number</label><input class="form-control" [(ngModel)]="model.roomNumber" name="roomNumber" required></div>
      <div class="mb-2"><label>Status</label>
        <select class="form-select" [(ngModel)]="model.status" name="status">
          <option>AVAILABLE</option><option>UNAVAILABLE</option>
        </select>
      </div>
      <button class="btn btn-primary">Save</button>
    </form>
  </div>
  `
})
export class RoomEditComponent implements OnInit {
  hotelId!: number; id?: number; model: Room = { roomNumber:'', status:'AVAILABLE' };
  constructor(private svc: RoomService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.hotelId = Number(this.route.snapshot.paramMap.get('hotelId'));
    const idp = this.route.snapshot.paramMap.get('id'); if(idp) this.id = Number(idp);
    if(this.id){ this.svc.list(this.hotelId).subscribe(r=>{ const room = r.find(x=>x.id===this.id); if(room) this.model = room; }); }
  }
  save() {
    if(this.id) {
      this.svc.update(this.hotelId, this.id, this.model).subscribe(() => this.router.navigate(['/hotels',this.hotelId,'rooms']));
    } else {
      this.svc.create(this.hotelId,this.model).subscribe(() => this.router.navigate(['/hotels',this.hotelId,'rooms']));
    }
  }
}
