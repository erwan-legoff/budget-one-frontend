import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () =>
      import('./transactions/transactions.routes').then((routes) => routes.TRANSACTIONS_ROUTES),
  },
];
