import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableMyAccounts } from './table-my-accounts';

describe('TableMyAccounts', () => {
  let component: TableMyAccounts;
  let fixture: ComponentFixture<TableMyAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableMyAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableMyAccounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
