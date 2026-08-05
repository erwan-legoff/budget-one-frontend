import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { TransactionApi } from '../transaction-api';

@Component({
  selector: 'app-transaction-import',
  imports: [ReactiveFormsModule],
  templateUrl: './transaction-import.html',
  styleUrl: './transaction-import.css',
})
export class TransactionImport {
  private readonly transactionApi = inject(TransactionApi);

  readonly form = new FormGroup({
    file: new FormControl<File | null>(null, Validators.required),
  });

  isSubmitting = false;
  success = false;

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.form.controls.file.setValue(input.files?.[0] ?? null);
    this.success = false;
  }

  submit(): void {
    const file = this.form.controls.file.value;

    if (!file) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.transactionApi.import(file).subscribe({
      next: () => {
        this.success = true;
        this.isSubmitting = false;
        this.form.reset();
      },
      error: () => {
        this.isSubmitting = false;
      },
    });
  }
}
