export interface Transaction {
  debit: number;
  credit: number;
  label: string;
  date: Date;
  category?: string;
}
