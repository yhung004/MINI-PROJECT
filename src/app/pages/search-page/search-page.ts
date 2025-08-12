import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../../services/local-storage'; 
import { ItemReport } from '../../interfaces/item-report';
import { BackButton } from "../../components/back-button/back-button";// Import FormsModule if needed for forms
@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [CommonModule, FormsModule, BackButton],
  templateUrl: './search-page.html',
})
export class SearchPage implements OnInit{
  searchQuery = '';
  approvedReports: ItemReport[] = [];

  constructor(private storageService: LocalStorageService) {}

  ngOnInit(): void {
    const reports = this.storageService.getData<ItemReport[]>('itemReports') || [];
    this.approvedReports = reports.filter((report: ItemReport) => report.approved);
  }
  approvedReport = [
    {
      title: 'Black Wallet',
      description: 'Lost near the library',
      type: 'lost',
      dateReported: new Date(),
      location: 'Main Library',
      imageUrl: 'https://via.placeholder.com/150',
      approved: true
    },
    {
      title: 'Silver Bracelet',
      description: 'Found in the park',
      type: 'found',
      dateReported: new Date(),
      location: 'City Park',
      imageUrl: 'https://via.placeholder.com/150',
      approved: true
    }
  ];

  filteredResults: any[] = [];
  lostResults: any[] = [];
  foundResults: any[] = [];

  searchItems() {
    const query = this.searchQuery.toLowerCase().trim();

    this.filteredResults = this.approvedReports.filter(report =>
      report.title.toLowerCase().includes(query) ||
      report.description.toLowerCase().includes(query) ||
      (report.location && report.location.toLowerCase().includes(query))
    );

    // Separate lost & found for template
    this.lostResults = this.filteredResults.filter(r => r.type === 'lost');
    this.foundResults = this.filteredResults.filter(r => r.type === 'found');
  }
  }

