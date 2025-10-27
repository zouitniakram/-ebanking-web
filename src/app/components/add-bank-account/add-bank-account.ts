import { Component, Input, OnInit, inject } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {AccountsService} from '../../services/accounts-service';
import {AddAccountRequestModel} from '../../model/account.model';

@Component({
  selector: 'app-add-bank-account',
  imports: [
    ReactiveFormsModule,
  ],
  templateUrl: './add-bank-account.html',
  styleUrl: './add-bank-account.css'
})
export class AddBankAccount implements OnInit {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountsService);


  @Input() customerId!: number; // ← input pour recevoir l'ID client

  addAccountFormGroup! : FormGroup;

  ngOnInit() {

    this.addAccountFormGroup= this.fb.group({
      accountType : this.fb.control('CURRENT'),
      balance :this.fb.control(0),
      overdraft : this.fb.control(null),
      interestRate : this.fb.control(null)
    });
  }

  handleSave() {
    const accountType : string =this.addAccountFormGroup.value.accountType;
    const balance : number = this.addAccountFormGroup.value.balance;
    const overdraft : number = this.addAccountFormGroup.value.overdraft;
    const interestRate: number = this.addAccountFormGroup.value.interestRate;
    if(accountType == 'CURRENT'){
      const data : AddAccountRequestModel = {balance: balance, overdraft: overdraft, customerId: this.customerId}
      this.accountService.addCurrentBankAccount(data).subscribe({
         next : data =>{
           alert("Current Account saved !!!");
           this.addAccountFormGroup.reset();
           window.location.reload();
         },
         error :(err)=>{
           console.log(err);
         }
       });

    } else if(accountType == 'SAVING'){
      const data : AddAccountRequestModel = {balance: balance, interestRate: interestRate, customerId: this.customerId}
      this.accountService.addSavingBankAccount(data).subscribe({
        next : data =>{
          alert("saving Account saved !!!");
          this.addAccountFormGroup.reset();
          window.location.reload();
        },
        error :(err)=>{
          console.log(err);
        }
      });
    }
  }
}
