import { Component, OnInit } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';

@Component({
  selector: 'app-bookings',
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>Bookings</h4>
      </div>
      <table class="table table-sm">
        <thead><tr><th>Customer</th><th>Hotel</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let b of bookings">
            <td>{{ b.customerName }}</td>
            <td>{{ b.hotelId }}</td>
            <td>{{ b.roomId }}</td>
            <td>{{ b.checkInDate }}</td>
            <td>{{ b.checkOutDate }}</td>
            <td>{{ b.status }}</td>
            <td>
              <button class="btn btn-sm btn-success me-1" (click)="checkin(b)">Checkin</button>
              <button class="btn btn-sm btn-secondary me-1" (click)="checkout(b)">Checkout</button>
              <button class="btn btn-sm btn-danger" (click)="cancel(b)">Cancel</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class BookingsComponent implements OnInit {
  bookings: Booking[] = [];
  loading = false;

  constructor(private svc: BookingService) {}

  ngOnInit() { this.load(); }

  load() { this.svc.list().subscribe(r => this.bookings = r, e => console.error(e)); }

  checkin(b: Booking) { this.svc.checkin(b.id!).subscribe(() => this.load()); }
  checkout(b: Booking) { this.svc.checkout(b.id!).subscribe(() => this.load()); }
  cancel(b: Booking) { if(confirm('Cancel booking?')) this.svc.cancel(b.id!).subscribe(() => this.load()); }
}
