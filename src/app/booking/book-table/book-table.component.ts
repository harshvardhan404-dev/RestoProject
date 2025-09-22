import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookingRequest } from 'src/app/models/booking-request';
import { BookingService } from 'src/app/booking/services/booking.service';

@Component({
  selector: 'app-book-table',
  templateUrl: './book-table.component.html',
  styleUrls: ['./book-table.component.css']
})
export class BookTableComponent implements OnInit {
  bookingDetails!: FormGroup;
  selectedRestaurant: any;
  bookings: BookingRequest[] = [];
  timeError: string = ''; // inline error message

  constructor(private formBuilder: FormBuilder, private bookingService: BookingService) {}

  ngOnInit(): void {
    this.bookingDetails = this.formBuilder.group({
      bookingDate: ['', Validators.required],
      bookingTime: ['', Validators.required],
      headCount: ['', [Validators.required, Validators.min(1)]],
    });

    this.bookingService.selectedRestaurant$.subscribe((restro: any) => {
      this.selectedRestaurant = restro;
    });

    // listen for bookingTime changes
    this.bookingDetails.get('bookingTime')?.valueChanges.subscribe(time => {
      this.validateBookingTime(time);
    });

    this.loadBookings();
  }

  validateBookingTime(time: string) {
    if (!this.selectedRestaurant || !time) {
      this.timeError = '';
      return;
    }

    const opening = this.selectedRestaurant.openingTime;
    const closing = this.selectedRestaurant.closingTime;

    if (opening && closing) {
      if (time < opening || time > closing) {
        this.timeError = `Booking time must be between ${opening} and ${closing}`;
      } else {
        this.timeError = '';
      }
    }
  }

  captureBookingDetails(): void {
    if (!this.selectedRestaurant) {
      alert('Please choose a restaurant first!');
      return;
    }

    if (this.bookingDetails.invalid || this.timeError) {
      alert(this.timeError || 'Please fill all booking details correctly!');
      return;
    }

    const bookingRequest: BookingRequest = {
      user_id: 1,
      rest_id: this.selectedRestaurant.id,
      date: this.bookingDetails.value.bookingDate,
      time: this.bookingDetails.value.bookingTime,
      headCount: this.bookingDetails.value.headCount,
      restaurantName: this.selectedRestaurant.name,
      image: this.selectedRestaurant.image
    };

    this.bookingService.addBooking(bookingRequest).subscribe(
      savedBooking => {
        this.bookings.push(savedBooking);
        alert(`Booking successful at ${this.selectedRestaurant.name}! 🍽️`);
        this.bookingDetails.reset();
      },
      error => {
        alert('Error creating booking: ' + error.message);
      }
    );
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe(data => {
      this.bookings = data;
    });
  }
}
