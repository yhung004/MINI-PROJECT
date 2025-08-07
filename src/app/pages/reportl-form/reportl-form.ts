import { Component } from '@angular/core';
import { BackButton } from "../../components/back-button/back-button";
import { FormsModule } from '@angular/forms';
import { ItemReport } from "../../interfaces/item-report";



@Component({
  selector: 'app-reportl-form',
  imports: [BackButton,FormsModule],
  templateUrl: './reportl-form.html',
  styleUrl: './reportl-form.css'
})
export class ReportlForm {
  report: ItemReport = {
    id: Date.now(),
    title: '',
    description: '',
    type: 'lost', // Default to 'lost', can be changed by user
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
    type: 'lost',
    imageUrl: '',
    dateReported: new Date().toISOString(),
    approved: false,
    reporterId: 0,
    location: '',
  };

}
}
