import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-found',
  imports: [RouterLink],
  templateUrl: './found.html',
  styleUrl: './found.css'
})
export class Found {
  label = input<string>('');
}
