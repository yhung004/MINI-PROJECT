import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../../services/local-storage';

@Component({
  selector: 'app-createaccount-page',
  standalone: true,
  imports: [BackButton,RouterLink,FormsModule,CommonModule],
  templateUrl: './createaccount-page.html',
  styleUrl: './createaccount-page.css'
})
export class CreateaccountPage {
  name = '';
  email = '';
  id = '';
  number = '';
  password = '';
  cpassword = '';
  error = '';

constructor(private storage: LocalStorageService, private router: Router) {}
 

// Save to local storage so navbar can show it





  signup() {
    if (this.name && this.email && this.password && this.id && this.number && (this.cpassword === this.password)) {
      const user = {
        name: this.name,
        email: this.email,
        id: Number(this.id),
        number: this.number,
        password: this.password
      };

      // Save to registered users and set as current user
      this.storage.addUser(user);
      this.storage.setCurrentUser(user);
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
  
      // Optionally set as current user
      localStorage.setItem('currentUser', JSON.stringify({ ...user, isAdmin: false }));
      // Navigate to login
      this.router.navigate(['/login']);
    } else if (this.cpassword !== this.password) {
      this.error = "Passwords don't match";
    } else {
      this.error = "All fields are required";
    }
  }
}
