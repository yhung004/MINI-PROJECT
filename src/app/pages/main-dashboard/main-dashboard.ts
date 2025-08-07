import { Component, OnInit } from '@angular/core';
import { Lost } from '../../components/lost/lost';
import { Found } from '../../components/found/found';
import { Login } from '../../components/login/login';
import { Search } from '../../components/search/search';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ItemReport } from '../../interfaces/item-report';
import { LocalStorage } from '../../services/local-storage';// Adjust path

@Component({
  selector: 'app-main-dashboard',
  imports: [Lost, Found, Login, RouterLink, RouterOutlet, CommonModule],
  templateUrl: './main-dashboard.html',
  styleUrls: ['./main-dashboard.css']
})
export class MainDashboard implements OnInit {
  activeTab: string = 'all-items';
  approvedReports: ItemReport[] = [];

  constructor(private storageService: LocalStorage) {}

  ngOnInit(): void {
    const reports = this.storageService.getData<ItemReport[]>('itemReports') || [];
    this.approvedReports = reports.filter(report => report.approved);
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }
  clearAll(): void {
    localStorage.clear();
  }
}
