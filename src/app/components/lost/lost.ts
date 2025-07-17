import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-lost',
  imports: [ RouterLink],
  templateUrl: './lost.html',
  styleUrl: './lost.css'
})
export class Lost {
  label = input<string>('');
}
