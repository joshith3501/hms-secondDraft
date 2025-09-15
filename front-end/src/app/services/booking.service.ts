import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking } from '../models/booking.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookingService {
  base = `${environment.apiBase}/booking-service/api/bookings`;

  constructor(private http: HttpClient) {}

  list(): Observable<Booking[]> { return this.http.get<Booking[]>(this.base); }
  listByHotel(hotelId: number): Observable<Booking[]> { return this.http.get<Booking[]>(`${this.base}/hotel/${hotelId}`); }
  create(b: Booking) { return this.http.post<Booking>(this.base, b); }
  checkin(id: number) { return this.http.post(`${this.base}/${id}/checkin`, {}); }
  checkout(id: number) { return this.http.post(`${this.base}/${id}/checkout`, {}); }
  cancel(id: number) { return this.http.post(`${this.base}/${id}/cancel`, {}); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
