import { Component, OnInit, inject } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {LoadingModal} from "../components/loading-modal/loading-modal";

import {AccountModel, BankAccountSearchRequestModel} from '../model/account.model';
import {AsyncPipe, NgClass} from '@angular/common';
import {AccountsService} from '../services/accounts-service';
import {catchError, finalize, Observable, of} from 'rxjs';

@Component({
  selector: 'app-search-accounts',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    LoadingModal,
    AsyncPipe,

    NgClass
  ],
  templateUrl: './search-accounts.html',
  styleUrl: './search-accounts.css'
})
export class SearchAccounts implements OnInit {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountsService);


  searchAccountsFormGroup!: FormGroup;
  accounts!: Observable<AccountModel[]>;
  loading = false;

  ngOnInit() {
    this.searchAccountsFormGroup = this.fb.group({
      rib: [''],
      swift: [''],
      agency: [''],
      status: [''],
      createdDate: [''],
      customerName: ['']
    });
  }



  handleSearchAccounts() {
    if (this.searchAccountsFormGroup.invalid) return;

    this.loading = true;

    const formValues = this.searchAccountsFormGroup.value;

    const searchRequest: BankAccountSearchRequestModel = {};
    Object.keys(formValues).forEach(key => {
      const value = formValues[key];
      if (value !== null && value !== '') {
        searchRequest[key as keyof BankAccountSearchRequestModel] = value;
      }
    });

    // Stocker directement l'Observable d'Array
    this.accounts = this.accountService.searchAccounts(searchRequest).pipe(
      catchError(err => {
        console.error(err);
        alert('Erreur lors de la recherche des comptes');
        return of(new Array<AccountModel>()); // Retourne un Array vide en cas d'erreur
      }),
      finalize(() => this.loading = false)
    );
  }

  handleReset() {
    this.searchAccountsFormGroup.reset();
  }


}
