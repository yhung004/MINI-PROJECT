import { Component } from '@angular/core';
import { BackButton } from "../../components/back-button/back-button";
import {FormControl, FormGroup ,ReactiveFormsModule} from "@angular/forms";


@Component({
  selector: 'app-reportl-form',
  imports: [BackButton,ReactiveFormsModule],
  templateUrl: './reportl-form.html',
  styleUrl: './reportl-form.css'
})
export class ReportlForm {

}
