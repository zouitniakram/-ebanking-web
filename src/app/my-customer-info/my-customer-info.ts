import { Component, OnInit, inject } from '@angular/core';
import {CustomerService} from '../services/customer-service';
import {CustomerModel} from '../model/customer.model';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-my-customer-info',
  imports: [
    DatePipe
  ],
  templateUrl: './my-customer-info.html',
  styleUrl: './my-customer-info.css'
})
export class MyCustomerInfo implements OnInit {
  private customerService = inject(CustomerService);

  customer: CustomerModel | null = null;

  ngOnInit(): void {
    this.loadCustomerInfo();
  }

  loadCustomerInfo(): void {
    this.customerService.getMyInfo().subscribe({
      next: (data) => this.customer = data,
      error: (err) => console.error("Erreur chargement customer info", err)
    });
  }
}
