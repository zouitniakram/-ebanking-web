import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCustomerInfo } from './my-customer-info';

describe('MyCustomerInfo', () => {
  let component: MyCustomerInfo;
  let fixture: ComponentFixture<MyCustomerInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCustomerInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCustomerInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
