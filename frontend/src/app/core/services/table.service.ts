import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { BehaviorSubject, Observable, map } from 'rxjs';

import { environment } from '../../../environments/environment';

interface RestaurantTable {
  table_id: number;
  restaurant_id: number;
  table_number: number;
  seating_capacity: number;
  table_status: string;
  is_active: number;
  restaurant_name: string;
}

interface TableResponse {
  success: boolean;
  message: string;
  data: RestaurantTable;
}

@Injectable({
  providedIn: 'root'
})
export class TableService {

  private apiUrl = environment.apiUrl;

  private tableNumber = new BehaviorSubject<string | null>(
    sessionStorage.getItem('tableNumber')
  );

  tableNumber$ = this.tableNumber.asObservable();

  constructor(private http: HttpClient) {}

  // Validate QR code

  validateQRCode(qrCode: string): Observable<RestaurantTable> {

    return this.http.post<TableResponse>(
      `${this.apiUrl}/tables/validate`,
      {
        restaurantId: environment.restaurantId,
        qrCode: qrCode
      }
    ).pipe(
      map(response => response.data)
    );

  }

  // Store table number

  setTableNumber(table: string): void {

    if (!/^[1-9]\d{0,2}$/.test(table)) {
      return;
    }

    sessionStorage.setItem('tableNumber', table);

    this.tableNumber.next(table);

  }

  // Get current table

  getTableNumber(): string | null {

    return this.tableNumber.value;

  }

  // Clear table session

  clearTable(): void {

    sessionStorage.removeItem('tableNumber');

    this.tableNumber.next(null);

  }

}
