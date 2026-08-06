import { Component, inject, OnInit, signal } from '@angular/core';
import { TransactionImport } from '../transaction-import/transaction-import';
import { TransactionApi } from '../transaction-api';
import { Transaction } from '../transaction';
import { finalize } from 'rxjs';
import { TransactionTable } from '../transaction-table/transaction-table';

@Component({
  selector: 'app-transaction-list',
  imports: [TransactionImport, TransactionTable],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})
export class TransactionList implements OnInit {
  private readonly transactionApi = inject(TransactionApi);

  readonly transactions = signal<Transaction[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.initTransactions();
  }

  initTransactions(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.transactionApi
      .findAll()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (transactions) => {
          this.transactions.set(transactions);
        },
        error: () => {
          this.error.set('Impossible de charger les transactions.');
        },
      });
  }
}
