import { Component, EventEmitter, Input, Output, OnInit, inject } from '@angular/core';
import {DatePipe, NgClass} from "@angular/common";
import {AccountModel} from '../../model/account.model';
import {AuthService} from '../../auth/auth-service';

@Component({
  selector: 'app-account-details',
  imports: [
    DatePipe,
    NgClass
  ],
  templateUrl: './account-details.html',
  styleUrl: './account-details.css'
})
export class AccountDetails implements OnInit {
  private auth = inject(AuthService);


  @Input() account! : AccountModel; // ← input pour recevoir l'ID account
  @Output() viewOperations = new EventEmitter<AccountModel>();
  roles : string[]  | null = null;


  ngOnInit(): void {

    this.roles = this.auth.getRoles();
  }

}
