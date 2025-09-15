import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  base = `${environment.apiBase}/users-service/api/admin/users`;
  constructor(private http: HttpClient) {}

  list() { return this.http.get<User[]>(this.base); }
  create(u: User) { return this.http.post<User>(this.base, u); }
  update(id: number, u: User) { return this.http.put<User>(`${this.base}/${id}`, u); }
  setActive(id: number, active: boolean) { return this.http.patch<User>(`${this.base}/${id}/activate?active=${active}`, {}); }
}
