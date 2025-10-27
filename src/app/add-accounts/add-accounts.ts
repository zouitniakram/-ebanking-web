import { Component, OnInit, inject } from '@angular/core';
import {LoadingModal} from '../components/loading-modal/loading-modal';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {AccountsService} from '../services/accounts-service';
import {AddAccountRequestModel} from '../model/account.model';

@Component({
  selector: 'app-add-accounts',
  imports: [
    LoadingModal,
    ReactiveFormsModule,
  ],
  templateUrl: './add-accounts.html',
  styleUrl: './add-accounts.css'
})
export class AddAccounts implements OnInit {
  private fb = inject(FormBuilder);
  private accountsService = inject(AccountsService);

  addAccountFormGroup!: FormGroup;
  loading = false;

  ngOnInit(): void {
    this.addAccountFormGroup = this.fb.group({
      customerId: [null, [Validators.required, Validators.min(1)]], // 🔹 Champ pour saisir l'ID client
      accountType: ['CURRENT', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]],
      overdraft: [0],      // spécifique CURRENT
      interestRate: [0]    // spécifique SAVING
    });

    // Réinitialiser les champs spécifiques selon le type de compte
    this.addAccountFormGroup.get('accountType')?.valueChanges.subscribe(type => {
      if (type === 'CURRENT') this.addAccountFormGroup.get('interestRate')?.reset();
      else this.addAccountFormGroup.get('overdraft')?.reset();
    });
  }

  handleSave(): void {
    if (this.addAccountFormGroup.invalid) return;

    this.loading = true;

    const formValues = this.addAccountFormGroup.value;
    const request: AddAccountRequestModel = {
      balance: formValues.balance,
      customerId: formValues.customerId
    };

    if (formValues.accountType === 'CURRENT') request.overdraft = formValues.overdraft;
    if (formValues.accountType === 'SAVING') request.interestRate = formValues.interestRate;

    const observable = formValues.accountType === 'CURRENT'
      ? this.accountsService.addCurrentBankAccount(request)
      : this.accountsService.addSavingBankAccount(request);

    observable.subscribe({
      next: () => {
        this.loading = false
        this.addAccountFormGroup.reset();
      },
      error: err => { console.error(err); this.loading = false; }
    });
  }
}
