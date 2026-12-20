import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TableService {

  private tableNumber = new BehaviorSubject<string | null>(
    sessionStorage.getItem('tableNumber')
  );

  tableNumber$ = this.tableNumber.asObservable();

  setTableNumber(table: string): void {
    if (!/^[1-9]\d{0,2}$/.test(table)) {
      return;
    }

    sessionStorage.setItem('tableNumber', table);

    this.tableNumber.next(table);
  }

  getTableNumber(): string | null {
    return this.tableNumber.value;
  }

  clearTable(): void {
    sessionStorage.removeItem('tableNumber');
    this.tableNumber.next(null);
  }

}
