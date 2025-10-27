import { Component, Input, OnInit, inject } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {DatePipe} from "@angular/common";
import {AccountsService} from '../../services/accounts-service';

@Component({
  selector: 'app-new-operation',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    DatePipe
  ],
  templateUrl: './new-operation.html',
  styleUrl: './new-operation.css'
})
export class NewOperation implements OnInit {
  private fb = inject(FormBuilder);
  private accountService = inject(AccountsService);

  @Input() accountId!: string; // ← input pour recevoir l'ID account

  operationFormGroup! : FormGroup;
  today = new Date();

  ngOnInit() {

    this.operationFormGroup= this.fb.group({
      operationType : this.fb.control('CREDIT'),
      amount :this.fb.control(0),
      description : this.fb.control(null),
      accountDestination : this.fb.control(null)
    });
  }

  handleSave() {
    const accountId : string = this.accountId
    const operationType : string =this.operationFormGroup.value.operationType;
    const amount : number = this.operationFormGroup.value.amount;
    const description : string = this.operationFormGroup.value.description;
    const accountDestination : string = this.operationFormGroup.value.accountDestination;
    if(operationType == 'DEBIT'){
      this.accountService.debit(accountId, amount, description).subscribe({
        next : data =>{
          alert("Sucess Debit!");
          this.operationFormGroup.reset();
          window.location.reload();
        },
        error :(err)=>{
          console.log(err);
        }
      });

    } else if(operationType == 'CREDIT'){
      this.accountService.credit(accountId, amount, description).subscribe({
        next : data =>{
          alert("Sucess Credit!");
          this.operationFormGroup.reset();
          window.location.reload();
        },
        error :(err)=>{
          console.log(err);
        }
      });
    } else if(operationType == 'TRANSFER'){
      this.accountService.transfer(accountId, accountDestination, amount, description).subscribe({
        next : data =>{
          alert("Sucess Transfer!");
          this.operationFormGroup.reset();
          window.location.reload();
        },
        error :(err)=>{
          console.log(err);
        }
      });
    }
  }
}
