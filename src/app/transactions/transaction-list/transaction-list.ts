import { Component } from '@angular/core';
import { TransactionImport } from '../transaction-import/transaction-import';

@Component({
  selector: 'app-transaction-list',
  imports: [TransactionImport],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})
export class TransactionList {}
