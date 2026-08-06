import { Component, input } from '@angular/core';
import { Transaction } from '../transaction';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-transaction-table',
  imports: [MatTableModule],
  templateUrl: './transaction-table.html',
  styleUrl: './transaction-table.css',
})
export class TransactionTable {
  transactions = input.required<Transaction[]>();
  readonly displayedColumns = ['date', 'label', 'category', 'debit', 'credit'];
}
