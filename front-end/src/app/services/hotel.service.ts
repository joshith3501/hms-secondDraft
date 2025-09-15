import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Hotel } from '../models/hotel.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HotelService {
  base = `${environment.apiBase}/hotels-service/api/admin/hotels`;

  constructor(private http: HttpClient) {}

  list(): Observable<Hotel[]> { return this.http.get<Hotel[]>(this.base); }
  get(id: number) { return this.http.get<Hotel>(`${this.base}/${id}`); }
  create(h: Hotel) { return this.http.post<Hotel>(this.base, h); }
  update(id: number, h: Hotel) { return this.http.put<Hotel>(`${this.base}/${id}`, h); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
