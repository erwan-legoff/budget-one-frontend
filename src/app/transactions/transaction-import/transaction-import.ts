import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { finalize } from 'rxjs';
import { TransactionApi } from '../transaction-api';

@Component({
  selector: 'app-transaction-import',
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './transaction-import.html',
  styleUrl: './transaction-import.css',
})
export class TransactionImport {
  @ViewChild('fileInput') private readonly fileInput?: ElementRef<HTMLInputElement>;

  private readonly transactionApi = inject(TransactionApi);

  readonly form = new FormGroup({
    file: new FormControl<File | null>(null, Validators.required),
  });

  readonly isSubmitting = signal(false);
  readonly success = signal(false);
  readonly error = signal<string | null>(null);

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.form.controls.file.setValue(input.files?.[0] ?? null);
    this.success.set(false);
    this.error.set(null);
  }

  submit(): void {
    const file = this.form.controls.file.value;

    if (!file) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.success.set(false);
    this.error.set(null);

    this.transactionApi
      .import(file)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.success.set(true);
          this.form.reset();
          if (this.fileInput) {
            this.fileInput.nativeElement.value = '';
          }
        },
        error: () => this.error.set("L'import a échoué."),
      });
  }
}
