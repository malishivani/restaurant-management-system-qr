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

  // Get selected portion price

  getUnitPrice(item: CartItem): number {

    return item.unitPrice ?? item.food.price;

  }

  // Get portion name

  getPortionName(item: CartItem): string {

    const hasPortions =
      (item.food.halfPrice ?? 0) > 0 ||
      (item.food.quarterPrice ?? 0) > 0;

    if (!hasPortions) {
      return 'Regular';
    }

    return item.portion ?? 'Full';

  }

  // Calculate individual item total

  getItemTotal(item: CartItem): number {

    return this.getUnitPrice(item) * item.quantity;

  }

  // Increase quantity

  increaseQuantity(index: number): void {

    this.cartService.increaseQuantity(index);

  }

  // Decrease quantity

  decreaseQuantity(index: number): void {

    this.cartService.decreaseQuantity(index);

  }

  // Remove individual food item

  removeItem(index: number): void {

    this.cartService.removeItem(index);

    this.cancelEdit();

    this.errorMessage = '';

  }

  // Edit cooking instructions

  editInstructions(
    index: number,
    item: CartItem
  ): void {

    this.editingIndex = index;

    this.instructionText = item.instructions ?? '';

  }

  // Save cooking instructions

  saveInstructions(index: number): void {

    this.cartService.updateInstructions(
      index,
      this.instructionText.trim()
    );

    this.cancelEdit();

  }

  // Cancel editing

  cancelEdit(): void {

    this.editingIndex = null;

    this.instructionText = '';

  }

  // Clear entire cart

  clearCart(): void {

    const confirmed = window.confirm(
      'Are you sure you want to clear your cart?'
    );

    if (confirmed) {

      this.cartService.clearCart();

      this.cancelEdit();

      this.errorMessage = '';

    }

  }

  // Handle missing food image

  onImageError(event: Event): void {

    const image = event.target as HTMLImageElement;

    if (!image.src.endsWith('/fallback.svg')) {

      image.src = 'assets/images/food/fallback.svg';

    }

  }

  // Navigate to checkout

  proceedToCheckout(): void {

    this.errorMessage = '';

    if (this.cartService.getCartCount() === 0) {

      this.errorMessage = 'Your cart is empty.';

      return;

    }

    if (!this.tableService.getTableNumber()) {

      this.errorMessage =
        'Please scan your table QR code before checkout.';

      return;

    }

    this.router.navigate(['/customer/checkout']);

  }

}
