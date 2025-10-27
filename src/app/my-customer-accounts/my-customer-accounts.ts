import { Component, OnInit, inject } from '@angular/core';
import {AccountModel} from '../model/account.model';
import {catchError, Observable, throwError} from 'rxjs';
import { Router} from '@angular/router';
import {CustomerService} from '../services/customer-service';
import {AccountDetails} from '../components/account-details/account-details';
import {AsyncPipe, DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-my-customer-accounts',
  imports: [
    AccountDetails,
    AsyncPipe,
    DecimalPipe
  ],
  templateUrl: './my-customer-accounts.html',
  styleUrl: './my-customer-accounts.css'
})
export class MyCustomerAccounts implements OnInit {
  private customerService = inject(CustomerService);
  private router = inject(Router);


  selectedAccount! : AccountModel;
  accounts!: Observable<AccountModel[]>;
  currentAccounts!: Observable<AccountModel[]>;
  savingAccounts!: Observable<AccountModel[]>;
  errorMessage!: string;

  ngOnInit() {
    this.getMySavingAccounts();
    this.getMyCurrentAccounts();
  }



  getMyCurrentAccounts() {
    this.currentAccounts = this.customerService.getMyCurrentAccounts().pipe(
      catchError(err=>{
        this.errorMessage=err.message;
        return throwError(err);
      })
    )
  };

  getMySavingAccounts() {
    this.savingAccounts = this.customerService.getMySavingAccounts().pipe(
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
