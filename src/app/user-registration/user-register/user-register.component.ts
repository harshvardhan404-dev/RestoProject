import { Component } from '@angular/core';
import { UserRegistrationService } from '../services/user-registration.service';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-user-register',
  templateUrl: './user-register.component.html',
  styleUrls: ['./user-register.component.css']
})
export class UserRegisterComponent {
  name: string = 'harsh';
  username: string = '';

  //registerService:RegisterService=new RegisterService();

  user = {
    name: '',
    email: '',
    phone: '',
    password: ''
  }

  employees = [
    { name: 'harsh', age: 20, salary: 53677, isVisible: true },
    { name: 'jhon', age: 23, salary: 35467, isVisible: false },
    { name: 'harry', age: 34, salary: 564778, isVisible: true }
  ]

  constructor(private registerService: UserRegistrationService,private router: Router) {
    this.name = 'raj';
    registerService.sample();
  }
  updateName(): void {
    this.name = 'HArry';
    this.registerService.updateName();
  }

  toggleVisibility(index: number): void {
    this.employees[index].isVisible = !this.employees[index].isVisible;
  }
  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.registerService.registerUser(this.user).subscribe({
        next: (res) => {
          alert('Registration Successful!');
          this.router.navigate(['/restaurants']);   // ✅ redirect to restaurants page
        },
        error: (err) => alert('Error: ' + err.message)
      });
    } else {
      alert('Form is invalid');
    }
  }
}