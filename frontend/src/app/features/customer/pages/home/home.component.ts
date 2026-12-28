import { Component, OnInit, OnDestroy } from "@angular/core";
import { Food } from "../../../../core/model/food.model";

import { MenuService } from "../../../../core/services/menu.service";

import { CartService } from "../../../../core/services/cart.service";
import { ActivatedRoute, Router } from "@angular/router";

import { TableService } from "../../../../core/services/table.service";

import { Subscription, switchMap, catchError, EMPTY } from "rxjs";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.css"],
})
export class HomeComponent implements OnInit, OnDestroy {
  searchText: string = "";

  selectedCategory: string = "All";

  currentSlide: number = 0;

  foods: Food[] = [];

  foodType: string = "All";

  cartMessage: string = "";

  private messageTimer?: ReturnType<typeof setTimeout>;

  private slideInterval?: ReturnType<typeof setInterval>;

  qrError: string = "";

  isValidatingTable: boolean = false;

  private qrSubscription?: Subscription;

  constructor(
    private menuService: MenuService,
    private cartService: CartService,
    private route: ActivatedRoute,
    private router: Router,
    public tableService: TableService,
  ) {}

  banners = [
    {
      id: 1,
      subtitle: "CHEF SPECIAL",
      title: "Every Bite Tells a Story",
      description: "Discover delicious flavours made with fresh ingredients.",
      buttonText: "Explore Menu",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200",
    },
    {
      id: 2,
      subtitle: "FRESHLY PREPARED",
      title: "Good Food, Good Mood",
      description: "Enjoy your favourite meals prepared just for you.",
      buttonText: "Order Now",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200",
    },
    {
      id: 3,
      subtitle: "SWEET MOMENTS",
      title: "A Little Sweet Happiness",
      description: "Complete your meal with our delicious desserts.",
      buttonText: "View Desserts",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=1200",
    },
  ];

  categories: {
    id: number;
    name: string;
    icon: string;
  }[] = [
    {
      id: 0,
      name: "All",
      icon: "bi-grid-fill",
    },
  ];

  ngOnInit(): void {
    this.checkQRCode();

    this.startCarousel();

    this.getCategories();

    this.getFoods();
  }

  checkQRCode(): void {
    this.qrSubscription = this.route.queryParamMap
      .pipe(
        switchMap((params) => {
          const qrCode = params.get("qr");

          if (qrCode === null) {
            this.isValidatingTable = false;
            return EMPTY;
          }

          this.tableService.clearTable();

          this.isValidatingTable = true;

          this.qrError = "";

          return this.tableService.validateQRCode(qrCode).pipe(
            catchError((error) => {
              this.isValidatingTable = false;

              this.qrError =
                error.status === 404 || error.status === 400
                  ? "Invalid QR code. Please scan again."
                  : "Unable to verify table. Please try again.";

              return EMPTY;
            }),
          );
        }),
      )
      .subscribe((table) => {
        this.tableService.setTableNumber(String(table.table_number));

        this.isValidatingTable = false;

        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { qr: null },
          queryParamsHandling: "merge",
          replaceUrl: true,
        });
      });
  }

  getFoods(): void {
    this.menuService.getAllFoods().subscribe({
      next: (response) => {
        this.foods = response;
      },

      error: (error) => {
        console.error("Error fetching food items", error);
      },
    });
  }
  getCategories(): void {
    this.menuService.getCategories().subscribe({
      next: (response) => {
        this.categories = [
          {
            id: 0,
            name: "All",
            icon: "bi-grid-fill",
          },

          ...response.map((category) => ({
            id: category.category_id,

            name: category.category_name,

            icon: this.categoryIcons[category.category_name] || "bi-grid-fill",
          })),
        ];

        console.log("Categories:", this.categories);
      },

      error: (error) => {
        console.error("Error fetching categories:", error);
      },
    });
  }
  categoryIcons: Record<string, string> = {
    "Veg Starters": "bi-flower1",
    "Non-Veg Starters": "bi-fire",
    "Veg Main Course": "bi-egg-fried",
    "Non-Veg Main Course": "bi-fire",
    "Roti & Breads": "bi-layers-fill",
    "Rice & Biryani": "bi-basket-fill",
  };

  get filteredFoods(): Food[] {
    const search = this.searchText.trim().toLowerCase();

    return this.foods.filter((food) => {
      const matchCategory =
        this.selectedCategory === "All" ||
        food.category === this.selectedCategory;

      const matchSearch =
        food.name.toLowerCase().includes(search) ||
        food.description.toLowerCase().includes(search) ||
        food.category.toLowerCase().includes(search);

      const matchFoodType =
        this.foodType === "All" ||
        (this.foodType === "Veg" && food.isVeg) ||
        (this.foodType === "Non-Veg" && !food.isVeg);

      return matchCategory && matchSearch && matchFoodType;
    });
  }

  selectFoodType(type: string): void {
    this.foodType = type;
  }

  addToCart(food: Food): void {
    this.cartService.addToCart(food);

    this.cartMessage = `${food.name} added to cart`;

    clearTimeout(this.messageTimer);

    this.messageTimer = setTimeout(() => {
      this.cartMessage = "";
    }, 2000);
  }

  resetFilters(): void {
    this.searchText = "";

    this.selectedCategory = "All";

    this.foodType = "All";
  }

  startCarousel(): void {
    this.stopCarousel();

    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopCarousel(): void {
    clearInterval(this.slideInterval);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.banners.length;
  }

  previousSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.banners.length) % this.banners.length;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  clearSearch(): void {
    this.searchText = "";
  }

  ngOnDestroy(): void {
    this.stopCarousel();

    clearTimeout(this.messageTimer);

    this.qrSubscription?.unsubscribe();
  }
}
