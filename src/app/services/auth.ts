import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UsersInterface } from '../interfaces/users-interface';

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly adminEmail = 'bokordedzigershwinamenuve2004@gmail.com';
  private readonly adminPassword = 'yhung1234';
  private users: UsersInterface[] = JSON.parse(localStorage.getItem('users') || '[]');

  currentUser: (UsersInterface & { isAdmin: boolean }) | null = null;

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    // Check admin first
    if (email === this.adminEmail && password === this.adminPassword) {
      this.currentUser = {
        id: 0,
        name: '',
        email: this.adminEmail,
        password: this.adminPassword,
        number: '',
        isAdmin: true
      };
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      return true;
    }

     // Then check regular users
  const users: UsersInterface[] = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    this.currentUser = { ...user, isAdmin: false };
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    return true;
  }

  return false;
}
  signup(user: UsersInterface): void {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }

  logout(): void {
    this.currentUser = null;
    this.router.navigate(['signin']);
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  isAdmin(): boolean {
    return this.currentUser?.isAdmin === true;
  }

  resetPassword(email: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.some((u: UsersInterface) => u.email === email);
  }
}
