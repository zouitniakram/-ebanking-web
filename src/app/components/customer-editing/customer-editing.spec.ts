import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerEditing } from './customer-editing';

describe('CustomerEditing', () => {
  let component: CustomerEditing;
  let fixture: ComponentFixture<CustomerEditing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerEditing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerEditing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
