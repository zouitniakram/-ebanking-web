import {Component, EventEmitter, Input, Output} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CustomerModel} from '../../model/customer.model';
import {DatePipe} from '@angular/common';


@Component({
  selector: 'app-customer-details',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    DatePipe
  ],
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css'
})
export class CustomerDetails {

  @Input() customer! : CustomerModel; // ← input pour recevoir l'ID account
  @Output() viewAccounts = new EventEmitter<CustomerModel>();
  @Output() deleteCustomer = new EventEmitter<CustomerModel>(); // 🔥 Emit uniquement l'ID

  onViewAccounts() {
    this.viewAccounts.emit(this.customer);
  }

  onDeleteCustomer() {
    this.deleteCustomer.emit(this.customer);
  }

}
