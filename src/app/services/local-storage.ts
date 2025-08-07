import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorage {

  constructor() {}

  // Save data to localStorage
  setData<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // Retrieve data from localStorage
  getData<T>(key: string): T | null {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }

  // Remove data from localStorage
  removeData(key: string): void {
    localStorage.removeItem(key);
  }

  // Clear all localStorage data (optional utility)
  clearAll(): void {
    localStorage.clear();
  }
}
