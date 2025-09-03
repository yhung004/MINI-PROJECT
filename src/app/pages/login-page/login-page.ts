import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { Auth } from '../../services/auth';
import{Router,RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-login-page',
  imports: [BackButton,FormsModule,CommonModule,RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
email ='';
password ='';
error = '';

constructor(private auth: Auth, private router: Router) {}

login() {
  const success = this.auth.login(this.email, this.password);

  if (success) {
    if (this.auth.isAdmin()) {
      this.router.navigate(['/signinn']); // Make sure this matches your route config
    } else {
      this.router.navigate(['signin']);
    }
  } else {
    this.error = 'Invalid credentials';
  }
}
CreateaccountPage(){
  this.router.navigate(['/create_account']);
}




}

