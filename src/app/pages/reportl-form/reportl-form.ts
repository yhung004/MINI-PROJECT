import { Component } from '@angular/core';
import { BackButton } from "../../components/back-button/back-button";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-reportl-form',
  imports: [BackButton,RouterOutlet],
  templateUrl: './reportl-form.html',
  styleUrl: './reportl-form.css'
})
export class ReportlForm {

}
