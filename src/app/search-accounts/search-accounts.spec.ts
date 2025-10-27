import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchAccounts } from './search-accounts';

describe('SearchAccounts', () => {
  let component: SearchAccounts;
  let fixture: ComponentFixture<SearchAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchAccounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
