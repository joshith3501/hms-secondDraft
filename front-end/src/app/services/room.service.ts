import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Room } from '../models/room.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RoomService {
  base = `${environment.apiBase}/hotels-service/api/admin/hotels`;

  constructor(private http: HttpClient) {}

  list(hotelId: number): Observable<Room[]> { return this.http.get<Room[]>(`${this.base}/${hotelId}/rooms`); }
  create(hotelId: number, room: Room) { return this.http.post<Room>(`${this.base}/${hotelId}/rooms`, room); }
  update(hotelId: number, roomId: number, room: Room) { return this.http.put<Room>(`${this.base}/${hotelId}/rooms/${roomId}`, room); }
  delete(hotelId: number, roomId: number) { return this.http.delete(`${this.base}/${hotelId}/rooms/${roomId}`); }
  updateStatus(roomId: number, status: string) { return this.http.put(`${environment.apiBase}/hotels-service/api/rooms/${roomId}/status?status=${status}`, {}); }
}
