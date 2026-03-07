import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor() { }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // true if token exists
  }

}
