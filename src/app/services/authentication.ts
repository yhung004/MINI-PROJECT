import { Injectable } from '@angular/core';
import { Observable,of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Authentication {
  private readonly TOKEN_KEY = 'auth_token';
  constructor() { }
  //Login method over here
  login(email:string, password:string): Observable<boolean> {
    
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);
    if (foundUser) {
      localStorage.setItem(this.TOKEN_KEY, 'dummy-jwt-token');
      return of(true);
    }
    return of(false);
  }
   
  //Create a new user's account over here


  //Forget Password over here


  //Logout method over here
}
