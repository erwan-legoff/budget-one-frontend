import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionEditDialog } from './transaction-edit-dialog';

describe('TransactionEditDialog', () => {
  let component: TransactionEditDialog;
  let fixture: ComponentFixture<TransactionEditDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionEditDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionEditDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
