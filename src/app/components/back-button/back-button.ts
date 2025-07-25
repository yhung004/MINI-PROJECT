import { Component,input} from '@angular/core';
import { Location } from '@angular/common';



@Component({
  selector: 'app-back-button',
  imports: [],
  templateUrl: './back-button.html',
  styleUrl: './back-button.css'
})
export class BackButton {
  label = input<string>("");
  constructor(private location: Location) {}

  goBack(): void {
    this.location.back(); // navigates to the previous page
  }
}
