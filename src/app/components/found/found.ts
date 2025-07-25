import { Component, input } from '@angular/core';


@Component({
  selector: 'app-found',
  imports: [],
  templateUrl: './found.html',
  styleUrl: './found.css'
})
export class Found {
  label = input<string>('');
}
