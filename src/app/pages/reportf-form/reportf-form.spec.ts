import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportfForm } from './reportf-form';

describe('ReportfForm', () => {
  let component: ReportfForm;
  let fixture: ComponentFixture<ReportfForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportfForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportfForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
