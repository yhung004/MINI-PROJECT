import { Component, Input, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemReport } from '../interfaces/item-report';
import { Emailing } from '../emailing';

@Component({
  selector: 'app-email-component',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule],
  templateUrl: './email-component.html',
  styleUrls: ['./email-component.css']
})
export class EmailComponent implements OnChanges {
  @Input() selectedReport: ItemReport | null = null;
  @Input() adminEmail: string = Emailing?.adminEmail ?? 'admin@campus.example';

  activeTab: 'messages' | 'email-admin' = 'messages';

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      yourName: ['', [Validators.required, Validators.minLength(2)]],
      yourEmail: ['', [Validators.required, Validators.email]],
      reportId: [''],
      reportTitle: [''],
      message: ['', [Validators.required, Validators.minLength(10)]],
      confirmReceived: [false, [Validators.requiredTrue]]
    });
  }

  ngOnChanges() {
    if (this.selectedReport) {
      this.form.patchValue({
        reportId: this.selectedReport.id?.toString() ?? '',
        reportTitle: this.selectedReport.title ?? '',
        message: this.defaultMessage(this.selectedReport)
      });
    }
  }

  setTab(tab: 'messages' | 'email-admin') {
    this.activeTab = tab;
  }

  defaultMessage(report: ItemReport) {
    const type = report.type?.toUpperCase() === 'FOUND' ? 'found item' : 'lost item';
    return `Hello Admin,

I’m confirming that I have successfully received my ${type}.

Details:
- Report ID: ${report.id}
- Title: ${report.title}
- Date Reported: ${report.dateReported ? new Date(report.dateReported).toDateString() : 'N/A'}

Thank you for the support.`;
  }

  sendEmail() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;
    const subject = encodeURIComponent(`Item Received Confirmation - ${v.reportId || 'No-ID'}`);
    const body = encodeURIComponent(
      `From: ${v.yourName} <${v.yourEmail}>

${v.message}`
    );

    window.location.href = `mailto:${this.adminEmail}?subject=${subject}&body=${body}`;
  }
}
