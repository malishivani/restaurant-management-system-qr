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

  addToCart(): void {

    if (this.food.isAvailable) {
      this.addFood.emit(this.food);
    }

  }

}
