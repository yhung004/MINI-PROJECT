import { Component } from '@angular/core';
import { Found } from "../../components/found/found";
import { Lost } from "../../components/lost/lost";
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from "../../components/header/header";

@Component({
  selector: 'app-home',
  imports: [Found, Lost, RouterOutlet, RouterLink, Header],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
