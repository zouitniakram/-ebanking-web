import {Component} from '@angular/core';
import {TableMyAccounts} from '../components/table-my-accounts/table-my-accounts';
import {AccountModel} from '../model/account.model';
import {TableOperations} from '../components/table-operations/table-operations';
import {NgClass} from '@angular/common';
import {NewOperation} from '../components/new-operation/new-operation';

@Component({
  selector: 'app-my-customer-operation',
  imports: [
    TableMyAccounts,
    TableOperations,
    NgClass,
    NewOperation,

  ],
  templateUrl: './my-customer-operation.html',
  styleUrl: './my-customer-operation.css'
})
export class MyCustomerOperation {

  currentStep = 1; // variable qui garde la step actuelle

  selectedAccount?: AccountModel;

  // Passe à l'étape suivante
  nextStep() {
    if (this.currentStep < 2) {
      this.currentStep++;
    }
  }

  // Retour à l'étape précédente ou reset
  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  // Revenir à la step 1 depuis n'importe où
  resetSteps() {
    this.currentStep = 1;
  }

  onAccountSelected(account: AccountModel) {
    this.selectedAccount = account;
  }

}
