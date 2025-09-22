import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRegisterComponent } from './user-registration/user-register/user-register.component';
import { BookTableComponent } from './booking/book-table/book-table.component';
import { HomeComponent } from './shared/home/home/home.component';
import { RestroListComponent } from './restro-list/restro-list/restro-list.component';
import { NotFoundComponent } from './shared/not-found/not-found/not-found.component';


const routes: Routes = [
  {
    path:'',
    component: HomeComponent
  },
  {
    path: 'register',
    loadChildren: () => import('./user-registration/user-registration.module').then(m=>m.UserRegistrationModule)
  },
  {
    path: 'booking',
    component: BookTableComponent
  },
  { 
    path: 'restaurants', 
    component: RestroListComponent 
  },
  { path: '**', 
    component: NotFoundComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }