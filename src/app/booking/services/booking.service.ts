import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private baseUrl = 'http://localhost:3000/bookings'; // adjust if needed

  // Track selected restaurant
  private selectedRestaurantSource = new BehaviorSubject<any>(null);
  selectedRestaurant$ = this.selectedRestaurantSource.asObservable();

  constructor(private http: HttpClient) {}

  setSelectedRestaurant(restro: any) {
    this.selectedRestaurantSource.next(restro);
  }

  addBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(this.baseUrl, bookingData);
  }

  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}
