import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Router } from '@angular/router';

import { Food } from '../../../core/model/food.model';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.css']
})
export class FoodCardComponent {

  @Input() food!: Food;

  @Output() addFood = new EventEmitter<Food>();

  constructor(private router: Router) {}

  // Check available portions

  get hasPortions(): boolean {

    return (
      (this.food?.halfPrice ?? 0) > 0 ||
      (this.food?.quarterPrice ?? 0) > 0
    );

  }

  // Get minimum available price

  get startingPrice(): number {

    const prices = [
      this.food.price,
      this.food.halfPrice,
      this.food.quarterPrice
    ].filter(
      (price): price is number =>
        typeof price === 'number' && price > 0
    );

    return prices.length
      ? Math.min(...prices)
      : this.food.price;

  }

  // Handle ADD button

  addToCart(): void {

    if (!this.food || !this.food.isAvailable) {
      return;
    }

    if (this.hasPortions) {

      this.router.navigate([
        '/customer/dish',
        this.food.id
      ]);

      return;
    }

    this.addFood.emit(this.food);

  }

  // Image fallback

  onImageError(event: Event): void {

    const image = event.target as HTMLImageElement;

    if (!image.src.endsWith('/fallback.svg')) {

      image.src = 'assets/images/food/fallback.svg';

    }

  }

}
