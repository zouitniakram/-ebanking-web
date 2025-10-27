import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBankAccount } from './add-bank-account';

describe('AddBankAccount', () => {
  let component: AddBankAccount;
  let fixture: ComponentFixture<AddBankAccount>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddBankAccount]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddBankAccount);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
