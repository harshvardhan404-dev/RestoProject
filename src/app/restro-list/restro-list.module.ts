import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RestroListComponent } from './restro-list/restro-list.component';
import { RestroCardComponent } from './restro-card/restro-card.component';



@NgModule({
  declarations: [
    RestroListComponent,
    RestroCardComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    RestroListComponent
  ]
})
export class RestroListModule { }
