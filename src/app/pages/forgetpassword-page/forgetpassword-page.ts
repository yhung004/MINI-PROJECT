import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-forgetpassword-page',
  imports: [BackButton,RouterLink,CommonModule,FormsModule],
  templateUrl: './forgetpassword-page.html',
  styleUrl: './forgetpassword-page.css'
})
export class ForgetpasswordPage {
  email = '';
  message = '';
  constructor(private auth: Auth) {}

  resetPassword() {
    const found = this.auth.resetPassword(this.email);
    this.message = found ? 'Reset link sent (simulated)' : 'Email not found';
}
}
