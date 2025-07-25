import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-createaccount-page',
  imports: [BackButton,RouterLink],
  templateUrl: './createaccount-page.html',
  styleUrl: './createaccount-page.css'
})
export class CreateaccountPage {

}
