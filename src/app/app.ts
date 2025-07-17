import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home],
  templateUrl: './app.html',
  styleUrl: './app.css',

})


//This is where the NgModule is defined, but in standalone components, we don't need it.
// This is the root component of the application, which is bootstrapped in main.ts.

export class App {
  protected title = 'MissingButFound';
}
