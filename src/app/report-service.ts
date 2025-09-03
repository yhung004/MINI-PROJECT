import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ItemReport } from './interfaces/item-report';
@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private reportsSubject = new BehaviorSubject<ItemReport[]>([]);
  reports$ = this.reportsSubject.asObservable();

  constructor() {
    this.loadReports();
  }

  private loadReports() {
    const storedReports: ItemReport[] = JSON.parse(localStorage.getItem('itemReports') || '[]');
    this.reportsSubject.next(storedReports);
  }

  private saveReports(reports: ItemReport[]) {
    localStorage.setItem('itemReports', JSON.stringify(reports));
    this.reportsSubject.next(reports);
  }

  approveReport(id: number) {
    const reports = this.reportsSubject.getValue().map(r =>
      r.id === id ? { ...r, approved: true } : r
    );
    this.saveReports(reports);
  }

  rejectReport(id: number) {
    const reports = this.reportsSubject.getValue().filter(r => r.id !== id);
    this.saveReports(reports);
  }

  markAsSolved(id: number) {
    const reports = this.reportsSubject.getValue().map(r =>
      r.id === id ? { ...r, solved: true } : r
    );
    this.saveReports(reports);
  }
}

