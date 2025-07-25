import { Component } from '@angular/core';
import { Search } from '../search/search';
import { Lost } from '../lost/lost';
import { Found } from "../found/found";
import { Login } from '../login/login';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [Search, Lost, Found,Login, RouterOutlet,RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  showButton = true;
}
