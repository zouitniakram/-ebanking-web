import { Component, Input, SimpleChanges, OnChanges, inject } from '@angular/core';
import { AsyncPipe, DatePipe, NgClass } from '@angular/common';
import { Observable } from 'rxjs';
import { AccountDetails } from '../../model/account-operations.model';
import { AccountsService } from '../../services/accounts-service';

@Component({
  selector: 'app-table-operations',
  standalone: true,
  imports: [
    AsyncPipe,
    DatePipe,
    NgClass
  ],
  templateUrl: './table-operations.html',
  styleUrl: './table-operations.css' // ✅ corrigé: styleUrls (au pluriel)
})
export class TableOperations implements OnChanges {
  private accountService = inject(AccountsService);

  @Input() accountId!: string;
  detailsObservable!: Observable<AccountDetails>;
  currentPage = 0;
  pageSize = 5;
  errorMessage!: string;

  /**
   * Appelé à chaque fois que le parent met à jour @Input() accountId
   */
  ngOnChanges(changes: SimpleChanges) {
    if (changes['accountId'] && this.accountId) {
      this.loadAccountDetails();
    }
  }

  /**
   * Charge les détails du compte et les opérations
   */
  private loadAccountDetails() {
    this.detailsObservable = this.accountService.getAccountAndOperations(
      this.accountId,
      this.currentPage,
      this.pageSize
    );

    // (Optionnel) log pour débogage
    this.detailsObservable.subscribe({
      next: (data) => console.log('✅ Détails reçus :', data),
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du compte.';
        console.error('❌ Erreur API :', err);
      }
    });
  }

  /**
   * Gère la pagination
   */
  gotoPage(page: number) {
    this.currentPage = page;
    this.loadAccountDetails(); // ✅ cohérence avec le même appel
  }

  getVisiblePages(totalPages: number, currentPage: number): number[] {
    const pages = [];
    const start = Math.max(0, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }
}
