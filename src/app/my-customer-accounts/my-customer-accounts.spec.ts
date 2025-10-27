import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCustomerAccounts } from './my-customer-accounts';

describe('MyCustomerAccounts', () => {
  let component: MyCustomerAccounts;
  let fixture: ComponentFixture<MyCustomerAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCustomerAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCustomerAccounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
