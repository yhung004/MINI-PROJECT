import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-createaccount-page',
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

  constructor(private auth: Auth, private router: Router) {}

  signup() {
    if (this.name && this.email && this.password && this.id && this.number&&(this.cpassword==this.password)) {
      const user = { name: this.name, email: this.email, password: this.password ,id: this.id, number: this.number };
      confirm('Please confirm your details before submitting:\n' +
            `Name: ${this.name}\n` +
            `Email: ${this.email}\n` +
            `ID: ${this.id}\n` +
            `Number: ${this.number}\n` +
            `Password: ${this.password}`);
      this.auth.signup(user);
      this.router.navigate(['/login']);
    } else if(this.cpassword!=this.password) {
      this.error = "Passwords don't match";
    } else
    { 
      this.error = "All fields are required";
    }
  }
}
