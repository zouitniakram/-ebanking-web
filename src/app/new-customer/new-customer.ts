import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../services/customer-service';
import { LoadingModal } from '../components/loading-modal/loading-modal';
import { CustomerModel } from '../model/customer.model';



@Component({
  selector: 'app-new-customer',
  standalone: true,
  imports: [ReactiveFormsModule, LoadingModal],
  templateUrl: './new-customer.html',
  styleUrls: ['./new-customer.css']
})
export class NewCustomer implements OnInit {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);


  newCustomerFormGroup!: FormGroup;
  loading = false;

  ngOnInit() {
    this.newCustomerFormGroup = this.fb.group({
      cin: [null, [Validators.required, Validators.minLength(6)]],
      profession: [null],
      name: [null, [Validators.required, Validators.minLength(4)]],
      birthDate: [null, [Validators.required]],
      phoneNumber: [null, [Validators.required, Validators.pattern(/^[0-9\+\-\s]{8,15}$/)]],
      email: [null, [Validators.required, Validators.email]],
      postalAddress: [null, [Validators.required]]
    });
  }

  get cin() { return this.newCustomerFormGroup.get('cin'); }
  get profession() { return this.newCustomerFormGroup.get('profession'); }
  get name() { return this.newCustomerFormGroup.get('name'); }
  get birthDate() { return this.newCustomerFormGroup.get('birthDate'); }
  get phoneNumber() { return this.newCustomerFormGroup.get('phone'); }
  get email() { return this.newCustomerFormGroup.get('email'); }
  get address() { return this.newCustomerFormGroup.get('address'); }

  handleSaveCustomer() {
    if (!this.newCustomerFormGroup.valid) return;

    this.loading = true;

    const customer: CustomerModel = this.newCustomerFormGroup.value;

    this.customerService.saveCustomer(customer).subscribe({
      next: () => {


        this.loading = false; // cacher la modal après 1.5s
        this.newCustomerFormGroup.reset();


        alert('Custumer saved !!!');
      },
      error: () => {
        setTimeout(() => this.loading = false, 1500);
      }
    });
  }


  handleReset() {
    this.newCustomerFormGroup.reset();
  }

}
