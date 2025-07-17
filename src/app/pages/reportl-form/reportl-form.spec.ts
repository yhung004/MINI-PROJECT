import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportlForm } from './reportl-form';

describe('ReportlForm', () => {
  let component: ReportlForm;
  let fixture: ComponentFixture<ReportlForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportlForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportlForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
