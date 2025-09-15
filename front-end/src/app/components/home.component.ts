import { Component } from '@angular/core';
@Component({
  selector: 'app-home',
  template: `
    <div class="card p-3">
      <h3>Welcome to Hotel Management</h3>
      <p>This frontend communicates with the Spring Boot microservices through the API gateway.</p>
      <ul>
        <li>Login to manage hotels and bookings</li>
        <li>Admins can create/update hotels, rooms, room types and users</li>
      </ul>
    </div>
  `
})
export class HomeComponent {}
