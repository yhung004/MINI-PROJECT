import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() {}

  // ====== Original method names (so existing code works) ======
  setData<T>(key: string, value: T): void {
    this.setItem(key, value);
  }

  getData<T>(key: string): T | null {
    return this.getItem<T>(key);
  }

  // ====== New method names ======
  setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving [${key}] to localStorage:`, error);
    }
  }

  getItem<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(key);
      return data ? (JSON.parse(data) as T) : null;
    } catch (error) {
      console.error(`Error reading [${key}] from localStorage:`, error);
      return null;
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }

  // ===== Custom helpers =====
  addUser(user: any): void {
    const users = this.getItem<any[]>('registeredUsers') || [];
    users.push(user);
    this.setItem('registeredUsers', users);
  }

  getUsers(): any[] {
    return this.getItem<any[]>('registeredUsers') || [];
  }

  updateUser(updatedUser: any): void {
    let users = this.getUsers();
    users = users.map(user => user.email === updatedUser.email ? updatedUser : user);
    this.setItem('registeredUsers', users);
  }

  setCurrentUser(user: any): void {
    this.setData('currentUser', user);
  }

  // Get current logged-in user
  getCurrentUser(): any {
    return this.getData<any>('currentUser');
  }

  clearCurrentUser(): void {
    this.removeItem('currentUser');
  }
}
