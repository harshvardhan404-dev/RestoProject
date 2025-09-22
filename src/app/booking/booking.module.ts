import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookTableComponent } from './book-table/book-table.component';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    BookTableComponent,
    
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  exports: [
    BookTableComponent
  ]
})
export class BookingModule { }