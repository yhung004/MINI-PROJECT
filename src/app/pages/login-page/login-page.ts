import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [BackButton,RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
email = " ";
password = " ";
error = " ";
}
