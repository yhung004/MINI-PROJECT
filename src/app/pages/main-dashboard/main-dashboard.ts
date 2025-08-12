import { Component, OnInit } from '@angular/core';
import { Search } from '../../components/search/search';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ItemReport } from '../../interfaces/item-report';
import { LocalStorageService } from '../../services/local-storage';
import { UsersInterface } from '../../interfaces/users-interface';
import { EditProfile } from "../../components/edit-profile/edit-profile";

@Component({
  selector: 'app-main-dashboard',
  imports: [RouterLink, RouterOutlet, CommonModule, Search, EditProfile],
  templateUrl: './main-dashboard.html',
  styleUrls: ['./main-dashboard.css']
})
export class MainDashboard implements OnInit {
  activeTab: string = 'all-items';
  approvedReports: ItemReport[] = [];

  constructor(private storageService: LocalStorageService) {}

  ngOnInit(): void {
    const reports = this.storageService.getData<ItemReport[]>('itemReports') || [];
    this.approvedReports = reports.filter((report: ItemReport) => report.approved);
  }


  setTab(tab: string) {
    this.activeTab = tab;
  }
  clearAll(): void {
    localStorage.clear();
  }

}
