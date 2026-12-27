import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Food } from '../../../core/model/food.model';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
  styleUrls: ['./food-card.component.css']
})
export class FoodCardComponent {

  @Input() food!: Food;

  @Output() addFood = new EventEmitter<Food>();

  // Add food to cart

  addToCart(): void {

    if (!this.food || !this.food.isAvailable) {
      return;
    }

    this.addFood.emit(this.food);

  }

  // Handle missing food images

  onImageError(event: Event): void {

    const image = event.target as HTMLImageElement;

    const fallbackImage = 'assets/images/food/fallback.svg';

    if (!image.src.endsWith('/fallback.svg')) {

      image.src = fallbackImage;

    }

  }

}
