
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Food } from '../model/food.model';
import { FOOD_DATA } from '../data/food-data';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private foods: Food[] = FOOD_DATA;

  constructor() {}

  // Get all food items

  getAllFoods(): Observable<Food[]> {
    return of(this.foods);
    // return this.http.get<Food[]>(this.apiUrl);
  }

  // Get food by ID

  getFoodById(id: number): Observable<Food | undefined> {

    const food = this.foods.find(
      item => item.id === id
    );

    return of(food);
  }

  // Get popular food items

  getPopularFoods(): Observable<Food[]> {

    const popularFoods = this.foods.filter(
      item => item.isPopular
    );

    return of(popularFoods);
  }

  // Get food by category

  getFoodByCategory(category: string): Observable<Food[]> {

    if (category === 'All') {
      return of(this.foods);
      // return this.http.get<Food[]>(this.apiUrl);
    }

    const filteredFoods = this.foods.filter(
      item => item.category === category
    );

    return of(filteredFoods);
  }

}
