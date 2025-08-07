import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly adminEmail = 'bokordedzigershwinamenuve2004@gmail.com';
  private readonly adminPassword = 'yhung1234';

  currentUser: any = null;

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    // Check admin first
    if (email === this.adminEmail && password === this.adminPassword) {
      this.currentUser = { email, isAdmin: true };
      return true;
    }
  
    // Then check regular users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
  
    if (user) {
      this.currentUser = { ...user, isAdmin: false };
      return true;
    }
  
    return false;
  }
  

  

  

  signup(user: { name: string; email: string; password: string;}): void {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }

  logout(): void {
    this.currentUser = null;
    this.router.navigate(['signin']); // ← Not 'admin-dasboard'
  }
  

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  isAdmin(): boolean {
    return this.currentUser?.isAdmin === true;
  }

  resetPassword(email: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.some((u: any) => u.email === email);
  }
}
