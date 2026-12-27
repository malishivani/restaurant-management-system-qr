import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { switchMap } from 'rxjs';

import { Food } from '../../../../core/model/food.model';

import { FoodPortion } from '../../../../core/model/cart.model';

import { MenuService }
  from '../../../../core/services/menu.service';

import { CartService }
  from '../../../../core/services/cart.service';

@Component({
  selector: 'app-dish-details',
  templateUrl: './dish-details.component.html',
  styleUrls: ['./dish-details.component.css']
})
export class DishDetailsComponent implements OnInit {

  food?: Food;

  quantity: number = 1;

  instructions: string = '';

  isLoading: boolean = true;

  errorMessage: string = '';

  selectedPortion: FoodPortion = 'Full';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.getFoodDetails();
  }

  // Get individual food details

  getFoodDetails(): void {

    this.route.paramMap.pipe(

      switchMap(params => {

        const id = Number(params.get('id'));

        this.isLoading = true;
        this.errorMessage = '';
        this.quantity = 1;
        this.instructions = '';
        this.selectedPortion = 'Full';
        this.food = undefined;

        return this.menuService.getFoodById(id);

      })

    ).subscribe({

      next: (response) => {

        this.food = response;

        this.isLoading = false;

        if (!this.food) {
          this.errorMessage = 'Dish not found.';
        }

      },

      error: () => {

        this.isLoading = false;

        this.errorMessage =
          'Unable to load dish details.';

      }

    });

  }

  // Check whether multiple portions are available

  get hasPortions(): boolean {

    return (
      (this.food?.quarterPrice ?? 0) > 0 ||
      (this.food?.halfPrice ?? 0) > 0
    );

  }

  // Select portion

  selectPortion(portion: FoodPortion): void {

    if (!this.food) {
      return;
    }

    if (
      portion === 'Quarter' &&
      !(this.food.quarterPrice && this.food.quarterPrice > 0)
    ) {
      return;
    }

    if (
      portion === 'Half' &&
      !(this.food.halfPrice && this.food.halfPrice > 0)
    ) {
      return;
    }

    this.selectedPortion = portion;

  }

  // Get selected portion price

  get selectedPrice(): number {

    if (!this.food) {
      return 0;
    }

    switch (this.selectedPortion) {

      case 'Quarter':
        return this.food.quarterPrice ?? 0;

      case 'Half':
        return this.food.halfPrice ?? 0;

      default:
        return this.food.price;

    }

  }

  // Increase quantity

  increaseQuantity(): void {

    if (this.quantity < 20) {
      this.quantity++;
    }

  }

  // Decrease quantity

  decreaseQuantity(): void {

    if (this.quantity > 1) {
      this.quantity--;
    }

  }

  // Calculate total price

  get totalPrice(): number {

    return this.selectedPrice * this.quantity;

  }

  // Add selected portion to cart

  addToCart(): void {

    if (
      !this.food ||
      !this.food.isAvailable ||
      this.selectedPrice <= 0
    ) {
      return;
    }

    this.cartService.addToCart(
      this.food,
      this.quantity,
      this.instructions,
      this.selectedPortion
    );

    this.router.navigate(['/customer/cart']);

  }

  // Handle missing image

  onImageError(event: Event): void {

    const image = event.target as HTMLImageElement;

    if (!image.src.endsWith('/fallback.svg')) {

      image.src = 'assets/images/food/fallback.svg';

    }

  }

  // Return to menu

  goBack(): void {

    this.router.navigate(['/customer/home']);

  }

}
