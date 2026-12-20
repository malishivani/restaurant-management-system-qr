import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';

import { Food } from '../../../../core/model/food.model';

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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.getFoodDetails();
  }

  // Get food details using route ID

  getFoodDetails(): void {

    this.route.paramMap.pipe(

      switchMap(params => {

        const id = Number(params.get('id'));

        this.isLoading = true;
        this.errorMessage = '';
        this.quantity = 1;
        this.instructions = '';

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

    return this.food
      ? this.food.price * this.quantity
      : 0;

  }

  // Add selected dish to cart

  addToCart(): void {

    if (!this.food || !this.food.isAvailable) {
      return;
    }

    this.cartService.addToCart(
      this.food,
      this.quantity,
      this.instructions
    );

    this.router.navigate(['/customer/cart']);

  }

  // Return to homepage

  goBack(): void {

    this.router.navigate(['/customer/home']);

  }

}
