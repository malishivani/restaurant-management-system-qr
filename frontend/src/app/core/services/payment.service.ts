import { Injectable } from '@angular/core';

import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor() {}

  // Generate demo transaction ID

  generateTransactionId(): string {

    return 'DEMO-TXN-' + Date.now();

  }

  // Simulate online payment

  processPayment(
    amount: number,
    method: 'UPI' | 'Card'
  ): Observable<{
    success: boolean;
    transactionId: string;
    amount: number;
    method: 'UPI' | 'Card';
    paymentDate: string;
  }> {

    return of({

      success: amount > 0,

      transactionId: this.generateTransactionId(),

      amount: amount,

      method: method,

      paymentDate: new Date().toISOString()

    }).pipe(

      delay(2000)

    );

  }

}
