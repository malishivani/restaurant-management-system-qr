import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BillingService {

  readonly taxRate = 5;

  private readonly maxDiscount = 200;

  constructor() {}

  // Calculate coupon discount

  calculateDiscount(
    subtotal: number,
    couponCode: string
  ): number {

    const coupon = couponCode.trim().toUpperCase();

    let discount = 0;

    if (coupon === 'WELCOME10') {

      discount = subtotal * 0.10;

    } else if (
      coupon === 'FOOD20' &&
      subtotal >= 500
    ) {

      discount = subtotal * 0.20;

    }

    return this.roundAmount(
      Math.min(discount, this.maxDiscount)
    );

  }

  // Calculate tax

  calculateTax(amount: number): number {

    return this.roundAmount(
      amount * this.taxRate / 100
    );

  }

  // Calculate complete bill

  calculateBill(
    subtotal: number,
    couponCode: string = ''
  ) {

    const discount = this.calculateDiscount(
      subtotal,
      couponCode
    );

    const taxableAmount = subtotal - discount;

    const tax = this.calculateTax(taxableAmount);

    const totalAmount = this.roundAmount(
      taxableAmount + tax
    );

    return {
      subtotal,
      discount,
      taxableAmount,
      tax,
      totalAmount
    };

  }

  // Round currency to two decimal places

  private roundAmount(amount: number): number {

    return Math.round(
      (amount + Number.EPSILON) * 100
    ) / 100;

  }

}
