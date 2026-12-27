import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

import {
  Observable,
  map,
  catchError,
  of,
  throwError
} from 'rxjs';

import { Food } from '../model/food.model';

import {
  ApiResponse,
  ApiListResponse,
  CategoryApi,
  FoodApi,
  FoodDetailsApi
} from '../model/api-response.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private readonly apiUrl = environment.apiUrl;

  private readonly restaurantId = environment.restaurantId;

  constructor(private http: HttpClient) {}

  // Get all categories

  getCategories(): Observable<CategoryApi[]> {

    return this.http.get<ApiListResponse<CategoryApi>>(
      `${this.apiUrl}/categories/${this.restaurantId}`
    ).pipe(
      map(response => response.data)
    );

  }

  // Get all available food items

  getAllFoods(): Observable<Food[]> {

    return this.http.get<ApiListResponse<FoodApi>>(
      `${this.apiUrl}/foods/${this.restaurantId}`
    ).pipe(
      map(response =>
        response.data.map(item => this.mapFood(item))
      )
    );

  }

  // Get individual food details

  getFoodById(id: number): Observable<Food | undefined> {

    return this.http.get<ApiResponse<FoodDetailsApi>>(
      `${this.apiUrl}/foods/${this.restaurantId}/details/${id}`
    ).pipe(

      map(response => this.mapFood(response.data)),

      catchError((error: HttpErrorResponse) => {

        if (error.status === 404) {
          return of(undefined);
        }

        return throwError(() => error);

      })

    );

  }

  // Get popular food items

  getPopularFoods(): Observable<Food[]> {

    return this.getAllFoods().pipe(

      map(foods =>
        foods.filter(food => food.isPopular)
      )

    );

  }

  // Get food items by category name

  getFoodByCategory(category: string): Observable<Food[]> {

    if (category === 'All') {
      return this.getAllFoods();
    }

    return this.getAllFoods().pipe(

      map(foods =>
        foods.filter(food => food.category === category)
      )

    );

  }

  // Get food items by category ID

  getFoodsByCategoryId(categoryId: number): Observable<Food[]> {

    return this.http.get<ApiListResponse<FoodApi>>(
      `${this.apiUrl}/foods/${this.restaurantId}/category/${categoryId}`
    ).pipe(

      map(response =>
        response.data.map(item => this.mapFood(item))
      )

    );

  }

  // Convert backend data into Angular Food model

  private mapFood(item: FoodApi | FoodDetailsApi): Food {

    return {

      id: item.food_id,

      restaurantId: item.restaurant_id,

      categoryId: item.category_id,

      name: item.food_name,

      category: item.category_name,

      description: item.description ?? '',

      price: Number(item.price),

      halfPrice: item.half_price !== null
        ? Number(item.half_price)
        : null,

      quarterPrice: item.quarter_price !== null
        ? Number(item.quarter_price)
        : null,

      image: item.image_url ?? '',

      rating: Number(item.rating ?? 0),

      isVeg: Boolean(item.is_veg),

      isPopular: Boolean(item.is_popular),

      isAvailable: Boolean(item.is_available),

      preparationTime: item.preparation_time,

      ingredients: 'ingredients' in item
        ? item.ingredients
        : [],

      allergens: 'potential_allergens' in item
        ? item.potential_allergens
        : [],

      allergyStatus: 'allergy_status' in item
        ? item.allergy_status
        : 'Unverified'

    };

  }

}
