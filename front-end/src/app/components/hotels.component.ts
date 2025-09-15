import { Component, OnInit } from '@angular/core';
import { Hotel } from '../models/hotel.model';
import { HotelService } from '../services/hotel.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotels',
  template: `
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4>Hotels</h4>
      <div><button class="btn btn-success" (click)="create()">New Hotel</button></div>
    </div>
    <div *ngIf="loading">Loading...</div>
    <table *ngIf="!loading" class="table table-striped">
      <thead><tr><th>Name</th><th>City</th><th>Address</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let h of hotels">
          <td>{{h.name}}</td>
          <td>{{h.city}}</td>
          <td>{{h.address}}</td>
          <td>{{h.status}}</td>
          <td>
            <button class="btn btn-sm btn-primary me-1" (click)="edit(h)">Edit</button>
            <button class="btn btn-sm btn-danger" (click)="remove(h)">Delete</button>
            <button class="btn btn-sm btn-secondary ms-1" (click)="viewRooms(h)">Rooms</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  `
})
export class HotelsComponent implements OnInit {
  hotels: Hotel[] = [];
  loading = false;

  constructor(private svc: HotelService, private router: Router) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.svc.list().subscribe({ next: (r) => { this.hotels = r; this.loading=false }, error: (e)=> { console.error(e); this.loading=false } });
  }

  create() { this.router.navigate(['/hotels/new']); }
  edit(h: Hotel) { this.router.navigate(['/hotels', h.id, 'edit']); }
  remove(h: Hotel) {
    if (!confirm('Delete hotel?')) return;
    this.svc.delete(h.id!).subscribe({ next: () => this.load(), error: e=>console.error(e) });
  }
  viewRooms(h: Hotel) { this.router.navigate(['/hotels', h.id, 'rooms']); }
}
