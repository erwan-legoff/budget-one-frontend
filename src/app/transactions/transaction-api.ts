import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from './transaction';

const API_ROOT = 'http://localhost:3000';
const TRANSACTION_ENDPOINT = `${API_ROOT}/budget`;

@Injectable({ providedIn: 'root' })
export class TransactionApi {
  private readonly http = inject(HttpClient);

  import(file: File): Observable<void> {
    const formData = new FormData();
    formData.append('file', file, file.name);

    return this.http.post<void>(TRANSACTION_ENDPOINT, formData);
  }

  findAll(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(TRANSACTION_ENDPOINT);
  }
}
