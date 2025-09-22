// restro-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-restro-card',
  templateUrl: './restro-card.component.html',
  styleUrls: ['./restro-card.component.css']
})
export class RestroCardComponent {
  @Input() restro: any;  // parent passes restaurant details
  @Output() book = new EventEmitter<any>(); // send event back

  onBook() {
    this.book.emit(this.restro); // send full restaurant object
  }
}
