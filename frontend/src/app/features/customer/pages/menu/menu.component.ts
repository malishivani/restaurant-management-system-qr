import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Food }
  from '../../../../core/model/food.model';

import { MenuService }
  from '../../../../core/services/menu.service';

import { CartService }
  from '../../../../core/services/cart.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit, OnDestroy {

  foods: Food[] = [];

  categories: string[] = ['All'];

  searchText: string = '';

  selectedCategory: string = 'All';

  foodType: string = 'All';

  sortBy: string = 'default';

  cartMessage: string = '';

  isLoading: boolean = true;

  errorMessage: string = '';

  private messageTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private menuService: MenuService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.getFoods();

    this.route.queryParamMap.subscribe(params => {

      this.selectedCategory =
        params.get('category') || 'All';

    });

  }

  // Fetch all food items

  getFoods(): void {

    this.menuService.getAllFoods().subscribe({

      next: (response) => {

        this.foods = response;

        this.categories = [
          'All',
          ...new Set(
            this.foods.map(food => food.category)
          )
        ];

        this.isLoading = false;

      },

      error: () => {

        this.isLoading = false;

        this.errorMessage =
          'Unable to load menu items.';

      }

    });

  }

  // Filter and sort dishes

  get filteredFoods(): Food[] {

    const search = this.searchText
      .trim()
      .toLowerCase();

    const result = this.foods.filter(food => {

      const matchSearch =
        food.name.toLowerCase().includes(search) ||
        food.category.toLowerCase().includes(search) ||
        food.description.toLowerCase().includes(search);

      const matchCategory =
        this.selectedCategory === 'All' ||
        food.category === this.selectedCategory;

      const matchType =
        this.foodType === 'All' ||
        (this.foodType === 'Veg' && food.isVeg) ||
        (this.foodType === 'Non-Veg' && !food.isVeg);

      return matchSearch &&
             matchCategory &&
             matchType;

    });

    if (this.sortBy === 'lowToHigh') {
      result.sort((a, b) => a.price - b.price);
    }

    if (this.sortBy === 'highToLow') {
      result.sort((a, b) => b.price - a.price);
    }

    if (this.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (this.sortBy === 'popular') {
      result.sort(
        (a, b) =>
          Number(b.isPopular) - Number(a.isPopular)
      );
    }

    return result;

  }

  // Select category

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  // Select food type

  selectFoodType(type: string): void {
    this.foodType = type;
  }

  // Add food to cart

  addToCart(food: Food): void {

    this.cartService.addToCart(food);

    this.cartMessage =
      `${food.name} added to cart`;

    clearTimeout(this.messageTimer);

    this.messageTimer = setTimeout(() => {

      this.cartMessage = '';

    }, 2000);

  }

  // Clear all filters

  resetFilters(): void {

    this.searchText = '';

    this.selectedCategory = 'All';

    this.foodType = 'All';

    this.sortBy = 'default';

  }

  ngOnDestroy(): void {

    clearTimeout(this.messageTimer);

  }

}
