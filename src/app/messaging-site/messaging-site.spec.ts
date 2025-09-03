import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessagingSite } from './messaging-site';

describe('MessagingSite', () => {
  let component: MessagingSite;
  let fixture: ComponentFixture<MessagingSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagingSite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessagingSite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
