import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import{Router} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login-page',
  imports: [BackButton,RouterLink,FormsModule,CommonModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
email ='';
password ='';
error = '';

constructor(private auth: Auth, private router: Router) {}

  login() {
    if (this.auth.login(this.email, this.password)) {
      if (this.auth.isAdmin()) {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/signin'])
      }
    } else {
      this.error = 'Invalid credentials';
    }
  }
}
