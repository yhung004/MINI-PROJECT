import { Component, OnInit } from '@angular/core';
import { ItemReport } from '../../interfaces/item-report';
import { UsersInterface } from '../../interfaces/users-interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../report-service';

@Component({
  selector: 'app-control-room',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './control-room.html',
  styleUrls: ['./control-room.css']
})
export class ControlRoom implements OnInit {
  reports: ItemReport[] = [];
  users: UsersInterface[] = [];
  stats = { totalUsers: 0, lostItems: 0, foundItems: 0, today: 0, thisWeek: 0, thisMonth: 0 };
  activeTab = 'all-items';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.reportService.reports$.subscribe(reports => {
      this.reports = reports;
      this.calculateStats();
    });

    const storedUsers = localStorage.getItem('users');
    this.users = storedUsers ? JSON.parse(storedUsers) : [];
    this.stats.totalUsers = this.users.length;
  }

  deleteUser(userId: number) {
    this.users = this.users.filter(user => user.id !== userId);
    localStorage.setItem('users', JSON.stringify(this.users));
    this.stats.totalUsers = this.users.length;
  }

  approveReport(id: number) {
    this.reportService.approveReport(id);
  }

  rejectReport(id: number) {
    this.reportService.rejectReport(id);
  }

  markAsSolved(reportId: number) {
    this.reportService.markAsSolved(reportId);
  }

  calculateStats() {
    const now = new Date();
    this.stats.lostItems = this.reports.filter(r => r.type === 'lost').length;
    this.stats.foundItems = this.reports.filter(r => r.type === 'found').length;

    this.stats.today = this.reports.filter(r => {
      if (!r.dateReported) return false;
      const date = new Date(r.dateReported);
      return date.toDateString() === now.toDateString();
    }).length;

    this.stats.thisWeek = this.reports.filter(r => {
      if (!r.dateReported) return false;
      const date = new Date(r.dateReported);
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 7);
      return date >= weekStart && date <= now;
    }).length;

    this.stats.thisMonth = this.reports.filter(r => {
      if (!r.dateReported) return false;
      const date = new Date(r.dateReported);
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    }).length;
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  clearAll() {
    localStorage.clear();
  }
}
