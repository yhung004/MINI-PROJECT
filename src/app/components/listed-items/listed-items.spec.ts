import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListedItems } from './listed-items';

describe('ListedItems', () => {
  let component: ListedItems;
  let fixture: ComponentFixture<ListedItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListedItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListedItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
