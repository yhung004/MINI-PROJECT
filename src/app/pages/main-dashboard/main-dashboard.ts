import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Search } from '../../components/search/search';
import { EditProfile } from '../../components/edit-profile/edit-profile';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { MessagingSite } from '../../messaging-site/messaging-site';
import { ReportService } from '../../report-service';
import { ItemReport } from '../../interfaces/item-report';
import { EmailComponent } from "../../email-component/email-component";


interface ChatMessage {
  sender: string;
  text: string;
}

@Component({
  selector: 'app-main-dashboard',
  imports: [RouterLink, RouterOutlet, CommonModule, Search, EditProfile, ReactiveFormsModule, MessagingSite, EmailComponent],
  templateUrl: './main-dashboard.html',
  styleUrls: ['./main-dashboard.css']
})
export class MainDashboard implements OnInit {
  activeTab: string = 'all-items';
  approvedReports: ItemReport[] = [];

  chatForm = new FormGroup({
    message: new FormControl('')
  });

  messages: ChatMessage[] = [];
  currentUser = 'You';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.reportService.reports$.subscribe(reports => {
      this.approvedReports = reports.filter(report => report.approved);
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }


  sendMessage() {
    const text = this.chatForm.value.message?.trim();
    if (!text) return;

    this.messages.push({ sender: this.currentUser, text });
    setTimeout(() => {
      this.messages.push({ sender: 'Friend', text: 'Got your message 👍' });
    }, 800);

    this.chatForm.reset();
  }
}
