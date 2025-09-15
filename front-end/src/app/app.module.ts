import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { HomeComponent } from './components/home.component';
import { LoginComponent } from './components/login.component';
import { HotelsComponent } from './components/hotels.component';
import { HotelEditComponent } from './components/hotel-edit.component';
import { RoomsComponent } from './components/rooms.component';
import { RoomEditComponent } from './components/room-edit.component';
import { RoomTypesComponent } from './components/room-types.component';
import { RoomTypeEditComponent } from './components/room-type-edit.component';
import { BookingsComponent } from './components/bookings.component';
import { UsersComponent } from './components/users.component';
import { UserEditComponent } from './components/user-edit.component';

import { AuthService } from './core/auth.service';
import { AuthInterceptor } from './core/auth.interceptor';
import { AuthGuard } from './core/auth.guard';
import { AdminGuard } from './core/admin.guard';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    HotelsComponent,
    HotelEditComponent,
    RoomsComponent,
    RoomEditComponent,
    RoomTypesComponent,
    RoomTypeEditComponent,
    BookingsComponent,
    UsersComponent,
    UserEditComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent, canActivate: [AuthGuard] },
      { path: 'login', component: LoginComponent },
      { path: 'hotels', component: HotelsComponent, canActivate: [AuthGuard] },
      { path: 'hotels/new', component: HotelEditComponent, canActivate: [AdminGuard] },
      { path: 'hotels/:id/edit', component: HotelEditComponent, canActivate: [AdminGuard] },
      { path: 'hotels/:hotelId/rooms', component: RoomsComponent, canActivate: [AuthGuard] },
      { path: 'hotels/:hotelId/rooms/new', component: RoomEditComponent, canActivate: [AdminGuard] },
      { path: 'hotels/:hotelId/rooms/:id/edit', component: RoomEditComponent, canActivate: [AdminGuard] },
      { path: 'room-types', component: RoomTypesComponent, canActivate: [AdminGuard] },
      { path: 'room-types/new', component: RoomTypeEditComponent, canActivate: [AdminGuard] },
      { path: 'room-types/:id/edit', component: RoomTypeEditComponent, canActivate: [AdminGuard] },
      { path: 'bookings', component: BookingsComponent, canActivate: [AuthGuard] },
      { path: 'users', component: UsersComponent, canActivate: [AdminGuard] },
      { path: 'users/new', component: UserEditComponent, canActivate: [AdminGuard] },
      { path: 'users/:id/edit', component: UserEditComponent, canActivate: [AdminGuard] },
      { path: '**', redirectTo: '' }
    ])
  ],
  providers: [
    AuthService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    AuthGuard,
    AdminGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
