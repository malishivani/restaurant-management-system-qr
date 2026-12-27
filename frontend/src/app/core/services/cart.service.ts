import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Food } from '../model/food.model';
import { CartItem, FoodPortion  } from '../model/cart.model';
import { TableService } from './table.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems =
    new BehaviorSubject<CartItem[]>([]);

  cartItems$ = this.cartItems.asObservable();

  private cartCount =
    new BehaviorSubject<number>(0);

  cartCount$ = this.cartCount.asObservable();

  private storageKey: string = '';

  constructor(private tableService: TableService) {

    this.tableService.tableNumber$.subscribe(table => {

      this.storageKey =
        `restaurant_cart_${table || 'guest'}`;

      this.loadCart();

    });

  }

  // Load cart from session storage

  private loadCart(): void {

    try {

      const savedCart =
        sessionStorage.getItem(this.storageKey);

      const items: CartItem[] =
        savedCart ? JSON.parse(savedCart) : [];

      this.cartItems.next(items);

      this.updateCartCount();

    } catch {

      this.cartItems.next([]);

      this.cartCount.next(0);

    }

  }

  // Save cart to session storage

  private saveCart(items: CartItem[]): void {

    this.cartItems.next(items);

    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );

    this.updateCartCount();

  }

  // Add food to cart

// Add food to cart with selected portion

addToCart(
  food: Food,
  quantity: number = 1,
  instructions: string = '',
  portion: FoodPortion = 'Full'
): void {

  if (
    !food.isAvailable ||
    !Number.isInteger(quantity) ||
    quantity < 1
  ) {
    return;
  }

  let unitPrice: number | null | undefined;

  switch (portion) {

    case 'Quarter':
      unitPrice = food.quarterPrice;
      break;

    case 'Half':
      unitPrice = food.halfPrice;
      break;

    case 'Full':
      unitPrice = food.price;
      break;

    default:
      return;

  }

  if (
    unitPrice == null ||
    !Number.isFinite(unitPrice) ||
    unitPrice <= 0
  ) {
    return;
  }

  const items = [...this.cartItems.value];

  const note = instructions.trim();

  const index = items.findIndex(item =>

    item.food.id === food.id &&

    (item.portion ?? 'Full') === portion &&

    item.instructions === note

  );

  if (index !== -1) {

    items[index] = {
      ...items[index],
      food,
      portion,
      unitPrice,
      quantity: items[index].quantity + quantity
    };

  } else {

    items.push({
      food,
      quantity,
      instructions: note,
      portion,
      unitPrice
    });

  }

  this.saveCart(items);

}

  // Increase quantity

  increaseQuantity(index: number): void {

    const items = [...this.cartItems.value];

    if (!items[index]) {
      return;
    }

    items[index] = {
      ...items[index],
      quantity: items[index].quantity + 1
    };

    this.saveCart(items);

  }

  // Decrease quantity

  decreaseQuantity(index: number): void {

    const items = [...this.cartItems.value];

    if (!items[index] || items[index].quantity <= 1) {
      return;
    }

    items[index] = {
      ...items[index],
      quantity: items[index].quantity - 1
    };

    this.saveCart(items);

  }

  // Remove individual item

  removeItem(index: number): void {

    const items = [...this.cartItems.value];

    if (!items[index]) {
      return;
    }

    items.splice(index, 1);

    this.saveCart(items);

  }

  // Update cooking instructions

  updateInstructions(
    index: number,
    instructions: string
  ): void {

    const items = [...this.cartItems.value];

    if (!items[index]) {
      return;
    }

    items[index] = {
      ...items[index],
      instructions: instructions.trim()
    };

    this.saveCart(items);

  }

  // Update navbar count

  private updateCartCount(): void {

    const count = this.cartItems.value.reduce(
      (total, item) => total + item.quantity,
      0
    );

    this.cartCount.next(count);

  }

  // Get cart items

  getCartItems(): CartItem[] {
    return this.cartItems.value;
  }

  // Get cart count

  getCartCount(): number {
    return this.cartCount.value;
  }

  // Calculate total
// Calculate total using selected portion price

getCartTotal(): number {

  return this.cartItems.value.reduce(

    (total, item) => {

      const price = item.unitPrice ?? item.food.price;

      return total + price * item.quantity;

    },

    0

  );

}

  // Clear entire cart

  clearCart(): void {

    this.cartItems.next([]);

    this.cartCount.next(0);

    sessionStorage.removeItem(this.storageKey);

  }

}
