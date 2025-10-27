import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCustomerOperation } from './my-customer-operation';

describe('MyCustomerOperation', () => {
  let component: MyCustomerOperation;
  let fixture: ComponentFixture<MyCustomerOperation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCustomerOperation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCustomerOperation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
