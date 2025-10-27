import { Component, OnInit, inject } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AsyncPipe} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {catchError, Observable, throwError} from 'rxjs';
import {AccountModel} from '../model/account.model';
import {AccountsService} from '../services/accounts-service';
import {AddBankAccount} from '../components/add-bank-account/add-bank-account';
import {AccountDetails} from '../components/account-details/account-details';

@Component({
  selector: 'app-customer-accounts',
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    AddBankAccount,
    AccountDetails,
  ],
  templateUrl: './customer-accounts.html',
  styleUrl: './customer-accounts.css'
})
export class CustomerAccounts implements OnInit {
  private route = inject(ActivatedRoute);
  private accountService = inject(AccountsService);
  private router = inject(Router);


  selectedAccount! : AccountModel;
  accounts!: Observable<AccountModel[]>;
  currentAccounts!: Observable<AccountModel[]>;
  savingAccounts!: Observable<AccountModel[]>;
  customerId!: number;
  errorMessage!: string;

  ngOnInit() {
    this.customerId = this.route.snapshot.params['id'];
    this.getCustomerSavingAccounts(this.customerId);
    this.getCustomerCurrentAccounts(this.customerId);
  }



  getCustomerCurrentAccounts(customerId: number) {
    this.currentAccounts = this.accountService.getCustomerCurrentAccounts(customerId).pipe(
      catchError(err=>{
        this.errorMessage=err.message;
        return throwError(err);
      })
    )
  };

  getCustomerSavingAccounts(customerId: number) {
    this.savingAccounts = this.accountService.getCustomerSavingAccounts(customerId).pipe(
      catchError(err=>{
        this.errorMessage=err.message;
        return throwError(err);
      })
    )
  };

  handleAccountsOperations(account : AccountModel) {
    this.router.navigateByUrl("account-operations/"+ account.id );
  }

  openAccountModal(account: AccountModel) {
    this.selectedAccount =account;
  }
}
