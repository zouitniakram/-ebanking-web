import { Component, Input, SimpleChanges, OnChanges, inject } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CustomerModel} from '../../model/customer.model';
import {CustomerService} from '../../services/customer-service';

@Component({
  selector: 'app-customer-editing',
    imports: [
        FormsModule,
        ReactiveFormsModule
    ],
  templateUrl: './customer-editing.html',
  styleUrl: './customer-editing.css'
})
export class CustomerEditing implements OnChanges {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);


  @Input() customer!: CustomerModel; // ← input pour recevoir le client

  editCustomerFormGroup! : FormGroup;

  ngOnChanges(changes: SimpleChanges): void {
    // Initialiser le formulaire uniquement si customer est défini
    if (changes['customer'] && this.customer) {
      this.editCustomerFormGroup = this.fb.group({
        name: [this.customer.name || null],
        postalAddress: [this.customer.postalAddress || null],
        phoneNumber: [this.customer.phoneNumber || null],
        email: [this.customer.email || null],
        birthDate: [this.customer.birthDate || null],
        profession: [this.customer.profession || null]
      });
    }
  }

  submit(): void {
    // Créer un objet CustomerModel avec seulement les champs modifiés
    const updatedCustomer: CustomerModel = {
      ...this.customer, // garde les autres champs inchangés
      ...this.editCustomerFormGroup.value // met à jour uniquement les champs remplis
    };

    // Appel du service pour update
    this.customerService.updateCustomer(this.customer.id, updatedCustomer)
      .subscribe({
        next: (res) => {
          window.location.reload();
          console.log("Client mis à jour :", res);
          // Émettre l'événement pour le parent (rafraîchir la table par exemple)

        },
        error: (err) => {
          console.error("Erreur lors de la mise à jour :", err);
        }
      });
  }

}
