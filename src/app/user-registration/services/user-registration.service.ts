import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegistrationRequest } from '../Models/registration-request';

@Injectable({
  providedIn: 'root'
})
export class UserRegistrationService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}
sample() {
    console.log("Sample method called!");
  }

  updateName() {
    console.log("Update name method called!");
  }
  registerUser(user: RegistrationRequest): Observable<RegistrationRequest> {
    return this.http.post<RegistrationRequest>(`${this.apiUrl}/users`, user);
  }
}
