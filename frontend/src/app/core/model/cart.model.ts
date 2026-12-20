import { Food } from './food.model';

export interface CartItem {
  food: Food;
  quantity: number;
  instructions: string;
}
