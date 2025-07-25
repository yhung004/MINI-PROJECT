import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetpasswordNumber } from './forgetpassword-number';

describe('ForgetpasswordNumber', () => {
  let component: ForgetpasswordNumber;
  let fixture: ComponentFixture<ForgetpasswordNumber>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgetpasswordNumber]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgetpasswordNumber);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
