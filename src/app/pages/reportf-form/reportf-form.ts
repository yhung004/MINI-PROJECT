import { Component } from '@angular/core';
import { BackButton } from '../../components/back-button/back-button';
import { ItemReport } from '../../interfaces/item-report';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reportf-form',
  imports: [ BackButton,FormsModule],
  templateUrl: './reportf-form.html',
  styleUrl: './reportf-form.css'
})

export class ReportfForm {
  report: ItemReport = {
    id: Date.now(),
    title: '',
    description: '',
    type: 'found', // Default to 'lost', can be changed by user
    location: '',
    contactInfo: '',
    imageUrl: '',
    dateReported: new Date().toISOString(),
    approved: false,
    reporterId: 0, // Assume 0 for now or fetch from logged-in user

}
onFileSelected(event: any) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    this.report.imageUrl = reader.result as string;
  };
  reader.readAsDataURL(file);
}
submitReport() {
  const reports = JSON.parse(localStorage.getItem('itemReports') || '[]');
  reports.push(this.report);
  localStorage.setItem('itemReports', JSON.stringify(reports));
  alert('Report submitted. Pending admin approval.');
  this.resetForm();
}  resetForm() {
  this.report = {
    id: Date.now(),
    title: '',
    description: '',
    type: 'found',
    imageUrl: '',
    dateReported: new Date().toISOString(),
    approved: false,
    reporterId: 0,
    location: '',
  };

}
}
