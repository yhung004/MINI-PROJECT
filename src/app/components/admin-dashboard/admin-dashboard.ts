import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { ItemReport } from '../../interfaces/item-report';
import { UsersInterface } from '../../interfaces/users-interface';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-admin-dashboard',
  imports: [ FormsModule,BrowserModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  reports: ItemReport[] = [];
  users: UsersInterface[] = [];
  stats = {
    totalUsers: 0,
    lostItems: 0,
    foundItems: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
  };

  ngOnInit(): void {
    this.loadReports();
    this.loadUsers();
    this.calculateStats();
  }

  loadReports() {
    this.reports = JSON.parse(localStorage.getItem('itemReports') || '[]');
  }

  loadUsers() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
    this.stats.totalUsers = this.users.length;
  }

  approveReport(id: number) {
    this.reports = this.reports.map((r) =>
      r.id === id ? { ...r, approved: true } : r
    );
    localStorage.setItem('itemReports', JSON.stringify(this.reports));
    this.loadReports();
  }

  rejectReport(id: number) {
    this.reports = this.reports.filter((r) => r.id !== id);
    localStorage.setItem('itemReports', JSON.stringify(this.reports));
    this.loadReports();
  }

  calculateStats() {
    const now = new Date();
    this.stats.lostItems = this.reports.filter(r => r.type === 'lost').length;
    this.stats.foundItems = this.reports.filter(r => r.type === 'found').length;

    this.stats.today = this.reports.filter((r) => {
      const date = new Date(r.dateReported);
      return date.toDateString() === now.toDateString();
    }).length;

    this.stats.thisWeek = this.reports.filter((r) => {
      const date = new Date(r.dateReported);
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 7);
      return date >= weekStart && date <= now;
    }).length;

    this.stats.thisMonth = this.reports.filter((r) => {
      const date = new Date(r.dateReported);
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length;
  }
}
