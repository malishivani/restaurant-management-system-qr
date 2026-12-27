// Common API success response

export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
}

// API response for multiple records

export interface ApiListResponse<T>
  extends ApiResponse<T[]> {
  total: number;
}

// API error response

export interface ApiErrorResponse {
  success: false;
  message: string;
}

// Category response

export interface CategoryApi {
  category_id: number;
  restaurant_id: number;
  category_name: string;
  category_image: string | null;
  description: string | null;
  display_order: number;
}

// Food response

export interface FoodApi {
  food_id: number;
  restaurant_id: number;
  category_id: number;
  category_name: string;
  food_name: string;
  description: string | null;
  price: string | number;
  half_price: string | number | null;
  quarter_price: string | number | null;
  image_url: string | null;
  rating: string | number | null;
  is_veg: number | boolean;
  is_popular: number | boolean;
  is_available: number | boolean;
  preparation_time: number;
}

// Individual food details response

export interface FoodDetailsApi extends FoodApi {
  ingredients: string[];
  potential_allergens: string[];
  allergy_status: 'Verified' | 'Unverified';
}
