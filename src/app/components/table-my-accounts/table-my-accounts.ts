import { Component, EventEmitter, Output, OnInit, inject } from '@angular/core';
import {AccountModel} from '../../model/account.model';
import {CustomerService} from '../../services/customer-service';
import {Router} from '@angular/router';
import {forkJoin, Observable, of} from 'rxjs';
import {AsyncPipe, NgClass} from '@angular/common';

@Component({
  selector: 'app-table-my-accounts',
  imports: [
    AsyncPipe,
    NgClass
  ],
  templateUrl: './table-my-accounts.html',
  styleUrl: './table-my-accounts.css'
})
export class TableMyAccounts implements OnInit {
  private customerService = inject(CustomerService);
  private router = inject(Router);


  allAccounts!: Observable<AccountModel[]>;
  errorMessage!: string;
  selectedAccount!: AccountModel;
  @Output() accountSelected = new EventEmitter<AccountModel>();

  ngOnInit() {
    this.loadAllAccounts();
  }

  loadAllAccounts() {
    forkJoin({
      current: this.customerService.getMyCurrentAccounts(),
      saving: this.customerService.getMySavingAccounts()
    }).subscribe({
      next: (res) => {
        const currentAccounts = res.current.map(a => ({ ...a, type: 'Current' }));
        const savingAccounts = res.saving.map(a => ({ ...a, type: 'Saving' }));
        this.allAccounts = of([...currentAccounts, ...savingAccounts]); // <-- ici on retransforme en Observable
      },
      error: (err) => this.errorMessage = err.message
    });
  }

  handleAccountsOperations(account: AccountModel) {
    this.router.navigateByUrl("account-operations/" + account.id);
  }

  selectAccount(account: AccountModel) {
    this.selectedAccount = account;
    this.accountSelected.emit(account); // émettre l'account sélectionné
  }
}
