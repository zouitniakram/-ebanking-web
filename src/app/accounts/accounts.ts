import { Component, OnInit, inject } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from "@angular/forms";
import {TableOperations} from '../components/table-operations/table-operations';
import {NewOperation} from '../components/new-operation/new-operation';

@Component({
  selector: 'app-accounts',
  imports: [

    ReactiveFormsModule,
    TableOperations,
    NewOperation,

  ],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class Accounts implements OnInit {
  private fb = inject(FormBuilder);

  accountFormGroup!: FormGroup;
  accountId ='';

  ngOnInit() {
    this.accountFormGroup = this.fb.group({
      accountId: this.fb.control('')
    });
  }

  handleSearchAccount() {
    const id = this.accountFormGroup.value.accountId;
    if (id) {
      this.accountId = id;
      console.log('✅ Account ID envoyé au composant TableOperations :', this.accountId);
    }
  }
}
