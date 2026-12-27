import { Food } from './food.model';

export type FoodPortion = 'Quarter' | 'Half' | 'Full';

export interface CartItem {

  food: Food;

  quantity: number;

  instructions: string;

  portion?: FoodPortion;

  unitPrice?: number;

}
