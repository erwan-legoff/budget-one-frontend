import { Routes } from '@angular/router';
import { TransactionImport } from './transaction-import/transaction-import';
import { TransactionList } from './transaction-list/transaction-list';

export const TRANSACTIONS_ROUTES: Routes = [
  {
    path: 'import',
    component: TransactionImport,
  },
  {
    path: '',
    component: TransactionList,
  },
];
