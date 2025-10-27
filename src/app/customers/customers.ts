import { Component, OnInit, inject } from '@angular/core';
import {AsyncPipe, DatePipe} from '@angular/common';
import {CustomerService} from '../services/customer-service';
import {CustomerModel} from '../model/customer.model';
import {catchError, Observable, throwError} from 'rxjs';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {CustomerDetails} from '../components/customer-details/customer-details';
import {CustomerEditing} from '../components/customer-editing/customer-editing';

@Component({
  selector: 'app-customers',
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    DatePipe,
    CustomerDetails,
    CustomerEditing
  ],
  templateUrl: './customers.html',
  styleUrls: ['./customers.css']})
export class Customers implements OnInit{
  private customerService = inject(CustomerService);
  private fb = inject(FormBuilder);
  private router = inject(Router);


  selectedCustomer!: CustomerModel;
  customers!: Observable<CustomerModel[]>;
  errorMessage!: string;
  searchFormGroup: FormGroup | undefined;

  ngOnInit() {

    this.searchFormGroup = this.fb.group({
      keyword : this.fb.control("")
    });

    this.handleSearchCustomers();

  }

  handleSearchCustomers() {
    const kw = this.searchFormGroup?.value.keyword;
    this.customers = this.customerService.searchCustomers(kw).pipe(
      catchError(err=>{
        this.errorMessage=err.message;
        return throwError(err);
      })
    )
  }

  handleDeleteCustomer(customer : CustomerModel) {
    const conf = confirm("Are you sure?");
    if(!conf) return;
    this.customerService.deleteCustomers(customer.id).subscribe({
      next : data =>{
        this.handleSearchCustomers();
      },
      error : err =>{
        console.log(err)
      }
    });
  }

  handleCustomerAccounts(customer: CustomerModel) {
    this.router.navigateByUrl("/customer-accounts/"+ customer.id );
  }

  openCustomerModal(customer: CustomerModel) {
    this.selectedCustomer = customer;
  }


}
