import { Component, OnInit } from '@angular/core';
import { Hotel } from '../models/hotel.model';
import { HotelService } from '../services/hotel.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-hotel-edit',
  template: `
  <div class="card p-3" style="max-width:720px;margin:auto">
    <h4 *ngIf="!id">Create Hotel</h4>
    <h4 *ngIf="id">Edit Hotel</h4>
    <form (ngSubmit)="save()" #f="ngForm">
      <div class="mb-2"><label class="form-label">Name</label><input class="form-control" [(ngModel)]="model.name" name="name" required></div>
      <div class="mb-2"><label class="form-label">City</label><input class="form-control" [(ngModel)]="model.city" name="city"></div>
      <div class="mb-2"><label class="form-label">Address</label><input class="form-control" [(ngModel)]="model.address" name="address"></div>
      <div class="mb-2"><label class="form-label">Status</label>
        <select class="form-select" [(ngModel)]="model.status" name="status">
          <option>ACTIVE</option><option>INACTIVE</option>
        </select>
      </div>
      <div class="d-flex justify-content-end"><button class="btn btn-primary">Save</button></div>
    </form>
  </div>
  `
})
export class HotelEditComponent implements OnInit {
  id?: number;
  model: Hotel = { name: '', city: '', address: '', status: 'ACTIVE' };

  constructor(private svc: HotelService, private route: ActivatedRoute, private router: Router) {
    const idp = this.route.snapshot.paramMap.get('id');
    if (idp) this.id = Number(idp);
  }

  ngOnInit() {
    if (this.id) {
      this.svc.get(this.id).subscribe((h: any) => this.model = h);
    }
  }

  save() {
    if (this.id) {
      this.svc.update(this.id, this.model).subscribe(() => this.router.navigate(['/hotels']));
    } else {
      this.svc.create(this.model).subscribe(() => this.router.navigate(['/hotels']));
    }
  }
}
