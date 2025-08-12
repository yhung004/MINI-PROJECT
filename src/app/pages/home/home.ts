import { Component } from '@angular/core';
import { Found } from "../../components/found/found";
import { Lost } from "../../components/lost/lost";
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from "../../components/header/header";
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../services/local-storage';
import { ItemReport } from '../../interfaces/item-report';
@Component({
  selector: 'app-home',
  imports: [Found, Lost, RouterOutlet, RouterLink, Header,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  approvedReports: ItemReport[] = [];

  constructor(private storageService: LocalStorageService) {}

  ngOnInit(): void {
    const reports = this.storageService.getData<ItemReport[]>('itemReports') || [];
    this.approvedReports = reports.filter(report => report.approved);
  }
}
