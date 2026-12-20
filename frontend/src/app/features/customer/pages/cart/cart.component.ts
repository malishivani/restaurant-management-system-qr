import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { CartService }
  from '../../../../core/services/cart.service';

import { TableService }
  from '../../../../core/services/table.service';

import { CartItem }
  from '../../../../core/model/cart.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  editingIndex: number | null = null;

  instructionText: string = '';

  errorMessage: string = '';

  constructor(
    public cartService: CartService,
    public tableService: TableService,
    private router: Router
  ) {}

  // Increase quantity

  increaseQuantity(index: number): void {

    this.cartService.increaseQuantity(index);

  }

  // Decrease quantity

  decreaseQuantity(index: number): void {

    this.cartService.decreaseQuantity(index);

  }

  // Remove food item

  removeItem(index: number): void {

    this.cartService.removeItem(index);

    this.cancelEdit();

  }

  // Edit instructions

  editInstructions(
    index: number,
    item: CartItem
  ): void {

    this.editingIndex = index;

    this.instructionText = item.instructions;

  }

  // Save instructions

  saveInstructions(index: number): void {

    this.cartService.updateInstructions(
      index,
      this.instructionText
    );

    this.cancelEdit();

  }

  // Cancel editing

  cancelEdit(): void {

    this.editingIndex = null;

    this.instructionText = '';

  }

  // Clear cart

  clearCart(): void {

    const confirmed = window.confirm(
      'Are you sure you want to clear your cart?'
    );

    if (confirmed) {

      this.cartService.clearCart();

      this.cancelEdit();

    }

  }

  // Calculate individual item total

  getItemTotal(item: CartItem): number {

    return item.food.price * item.quantity;

  }

  // Navigate to checkout

  proceedToCheckout(): void {

    if (!this.tableService.getTableNumber()) {

      this.errorMessage =
        'Please scan your table QR code before checkout.';

      return;
    }

    if (this.cartService.getCartCount() === 0) {
      return;
    }

    this.router.navigate(['/customer/checkout']);

  }

}
