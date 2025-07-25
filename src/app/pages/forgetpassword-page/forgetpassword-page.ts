import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgetpassword-page',
  imports: [BackButton,RouterLink],
  templateUrl: './forgetpassword-page.html',
  styleUrl: './forgetpassword-page.css'
})
export class ForgetpasswordPage {

}
