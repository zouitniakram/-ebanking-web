import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAccounts } from './add-accounts';

describe('AddAccounts', () => {
  let component: AddAccounts;
  let fixture: ComponentFixture<AddAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAccounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
