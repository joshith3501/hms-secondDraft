import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { RoomType } from '../models/room-type.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RoomTypeService {
  base = `${environment.apiBase}/hotels-service/api/admin/room-types`;

  constructor(private http: HttpClient) {}

  list(): Observable<RoomType[]> { return this.http.get<RoomType[]>(this.base); }
  get(id: number) { return this.http.get<RoomType>(`${this.base}/${id}`); }
  create(rt: RoomType) { return this.http.post<RoomType>(this.base, rt); }
  update(id: number, rt: RoomType) { return this.http.put<RoomType>(`${this.base}/${id}`, rt); }
  delete(id: number) { return this.http.delete(`${this.base}/${id}`); }
}
