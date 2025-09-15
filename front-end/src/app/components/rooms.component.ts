import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../services/room.service';
import { Room } from '../models/room.model';

@Component({
  selector: 'app-rooms',
  template: `
  <div>
    <h4>Rooms for Hotel {{hotelId}}</h4>
    <button class="btn btn-success mb-2" (click)="create()">Add Room</button>
    <table class="table table-bordered table-sm">
      <thead><tr><th>ID</th><th>Room Number</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let r of rooms">
          <td>{{r.id}}</td><td>{{r.roomNumber}}</td><td>{{r.status}}</td>
          <td>
            <button class="btn btn-sm btn-primary me-1" (click)="edit(r)">Edit</button>
            <button class="btn btn-sm btn-danger me-1" (click)="remove(r)">Delete</button>
            <button class="btn btn-sm btn-warning" (click)="toggleStatus(r)">{{ r.status==='AVAILABLE'?'Mark Unavailable':'Mark Available' }}</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class RoomsComponent implements OnInit {
  hotelId!: number;
  rooms: Room[] = [];
  constructor(private svc: RoomService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.hotelId = Number(this.route.snapshot.paramMap.get('hotelId'));
    this.load();
  }
  load() { this.svc.list(this.hotelId).subscribe(r => this.rooms = r, e=>console.error(e)); }
  create() { this.router.navigate(['/hotels', this.hotelId, 'rooms', 'new']); }
  edit(r: Room) { this.router.navigate(['/hotels', this.hotelId, 'rooms', r.id, 'edit']); }
  remove(r: Room) { if(confirm('Delete?')) this.svc.delete(this.hotelId, r.id!).subscribe(() => this.load()); }
  toggleStatus(r: Room) {
    const newStatus = r.status==='AVAILABLE'?'UNAVAILABLE':'AVAILABLE';
    this.svc.updateStatus(r.id!, newStatus).subscribe(() => this.load());
  }
}
