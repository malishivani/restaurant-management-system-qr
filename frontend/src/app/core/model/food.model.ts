export interface Food {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  isVeg: boolean;
  isPopular: boolean;
  isAvailable: boolean;
  preparationTime: number;
  ingredients: string[];
  allergens: string[];
}
