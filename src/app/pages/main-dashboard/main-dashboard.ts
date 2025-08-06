import { Component } from '@angular/core';
import { Lost } from '../../components/lost/lost';
import { Found } from '../../components/found/found';
import { Login } from '../../components/login/login';
import { Search } from '../../components/search/search';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-main-dashboard',
  imports: [Lost,Found,Login,RouterLink,RouterOutlet,CommonModule],
  templateUrl: './main-dashboard.html',
  styleUrl: './main-dashboard.css'
})
export class MainDashboard {
activeTab: string = ('all-items');
setTab(tab: string) {
 this.activeTab = tab;
}
}
