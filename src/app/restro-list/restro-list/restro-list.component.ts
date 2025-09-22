import { Component } from '@angular/core';
import { BookingService } from 'src/app/booking/services/booking.service';
import { Router } from '@angular/router';
import { RestaurantService } from '../services/restaurant.service';
import { Restaurant } from 'src/app/models/restaurant';

@Component({
  selector: 'app-restro-list',
  templateUrl: './restro-list.component.html',
  styleUrls: ['./restro-list.component.css']
})
export class RestroListComponent {
  restaurants: Restaurant[] = [];

  constructor(
    private bookingService: BookingService,
    private router: Router,
    restaurantService: RestaurantService
  ) {
    restaurantService.getRestaurants().subscribe(data => {
      this.restaurants = data;
    });
  }
  selectRestaurant(restro: any) {
  this.bookingService.setSelectedRestaurant(restro);
}


  handleBooking(restro: Restaurant) {
    this.bookingService.setSelectedRestaurant(restro);
    this.router.navigate(['/booking']);
  }
}
