import { Component } from '@angular/core';
import { ItemReport } from '../../interfaces/item-report';
import { UsersInterface } from '../../interfaces/users-interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-control-room',
  imports: [FormsModule,CommonModule],
  templateUrl: './control-room.html',
  styleUrl: './control-room.css'
})
export class ControlRoom {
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

// Load item reports from localStorage
loadReports(): void {
  const storedReports = localStorage.getItem('itemReports');
  this.reports = storedReports ? JSON.parse(storedReports) : [];
}

// Load users from localStorage
loadUsers(): void {
  const storedUsers = localStorage.getItem('users');
  this.users = storedUsers ? JSON.parse(storedUsers) : [];
  this.stats.totalUsers = this.users.length;
}

// Approve a report by setting 'approved' to true
approveReport(id: number): void {
  this.reports = this.reports.map((r) =>
    r.id === id ? { ...r, approved: true } : r
  );
  localStorage.setItem('itemReports', JSON.stringify(this.reports));
  this.calculateStats(); // Update stats after approval
}

// Reject (delete) a report
rejectReport(id: number): void {
  this.reports = this.reports.filter((r) => r.id !== id);
  localStorage.setItem('itemReports', JSON.stringify(this.reports));
  this.calculateStats(); // Update stats after rejection
}

// Calculate statistical data
calculateStats(): void {
  const now = new Date();

  this.stats.lostItems = this.reports.filter((r) => r.type === 'lost').length;
  this.stats.foundItems = this.reports.filter((r) => r.type === 'found').length;

  this.stats.today = this.reports.filter((r) => {
    if (!r.dateReported) return false;
    const date = new Date(r.dateReported);
    return date.toDateString() === now.toDateString();
  }).length;

  this.stats.thisWeek = this.reports.filter((r) => {
    if (!r.dateReported) return false;
    const date = new Date(r.dateReported);
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 7);
    return date >= weekStart && date <= now;
  }).length;

  this.stats.thisMonth = this.reports.filter((r) => {
    if (!r.dateReported) return false;
    const date = new Date(r.dateReported);
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;
}

}
