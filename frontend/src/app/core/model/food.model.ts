export interface Food {

  id: number;

  restaurantId?: number;

  categoryId?: number;

  name: string;

  category: string;

  description: string;

  price: number;

  halfPrice?: number | null;

  quarterPrice?: number | null;

  image: string;

  rating: number;

  isVeg: boolean;

  isPopular: boolean;

  isAvailable: boolean;

  preparationTime: number;

  ingredients: string[];

  allergens: string[];

  allergyStatus?: 'Verified' | 'Unverified';

}
