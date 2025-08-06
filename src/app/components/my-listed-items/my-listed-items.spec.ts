import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyListedItems } from './my-listed-items';

describe('MyListedItems', () => {
  let component: MyListedItems;
  let fixture: ComponentFixture<MyListedItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyListedItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyListedItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
