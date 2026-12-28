import { Component } from "@angular/core";

import { FormBuilder, FormGroup, Validators } from "@angular/forms";

import { Router } from "@angular/router";

import { CartService } from "../../../../core/services/cart.service";

import { TableService } from "../../../../core/services/table.service";

import { BillingService } from "../../../../core/services/billing.service";

import { OrderService } from "../../../../core/services/order.service";

import { Order } from "../../../../core/model/order.model";
import { CartItem } from "../../../../core/model/cart.model";
@Component({
  selector: "app-checkout",
  templateUrl: "./checkout.component.html",
  styleUrls: ["./checkout.component.css"],
})
export class CheckoutComponent {
  checkoutForm: FormGroup;

  couponCode: string = "";

  appliedCoupon: string = "";

  couponMessage: string = "";

  couponError: string = "";

  errorMessage: string = "";

  isSubmitting: boolean = false;

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    public tableService: TableService,
    public billingService: BillingService,
    private orderService: OrderService,
    private router: Router,
  ) {
    this.checkoutForm = this.fb.group({
      customerName: [
        "",
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
          Validators.pattern(/^\S(?:.*\S)?$/),
        ],
      ],

      mobileNumber: ["", [Validators.pattern(/^[6-9][0-9]{9}$/)]],

      specialInstructions: ["", [Validators.maxLength(250)]],
    });
  }

  // Access form controls

  get f() {
    return this.checkoutForm.controls;
  }

  // Get complete bill

  get bill() {
    return this.billingService.calculateBill(
      this.cartService.getCartTotal(),
      this.appliedCoupon,
    );
  }

  // Apply coupon

  applyCoupon(): void {
    this.couponError = "";

    this.couponMessage = "";

    const code = this.couponCode.trim().toUpperCase();

    const subtotal = this.cartService.getCartTotal();

    if (!code) {
      this.couponError = "Please enter a coupon code.";

      return;
    }

    if (code !== "WELCOME10" && code !== "FOOD20") {
      this.couponError = "Invalid coupon code.";

      return;
    }

    if (code === "FOOD20" && subtotal < 500) {
      this.couponError = "Minimum order amount is ₹500.";

      return;
    }

    this.appliedCoupon = code;

    this.couponMessage = "Coupon applied successfully!";
  }

  // Remove coupon

  removeCoupon(): void {
    this.couponCode = "";

    this.appliedCoupon = "";

    this.couponMessage = "";

    this.couponError = "";
  }
// Get selected portion price

getUnitPrice(item: CartItem): number {
  return item.unitPrice ?? item.food.price;
}

// Get portion name

getPortionName(item: CartItem): string {

  const hasPortions =
    (item.food.halfPrice ?? 0) > 0 ||
    (item.food.quarterPrice ?? 0) > 0;

  return hasPortions
    ? item.portion ?? 'Full'
    : 'Regular';
}

// Calculate individual item total

getItemTotal(item: CartItem): number {
  return this.getUnitPrice(item) * item.quantity;
}

// Image fallback

onImageError(event: Event): void {

  const image = event.target as HTMLImageElement;

  if (!image.src.endsWith('/fallback.svg')) {
    image.src = 'assets/images/food/fallback.svg';
  }
}

  // Place order

  placeOrder(): void {
    this.errorMessage = "";

    if (this.isSubmitting) {
      return;
    }

    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();

      return;
    }

    const tableNumber = this.tableService.getTableNumber();

    if (!tableNumber) {
      this.errorMessage = "Please scan your table QR code.";

      return;
    }

    if (this.cartService.getCartCount() === 0) {
      this.errorMessage = "Your cart is empty.";

      return;
    }

    this.isSubmitting = true;

    const formData = this.checkoutForm.getRawValue();

    const order: Order = {
      orderId: this.orderService.generateOrderId(),

      tableNumber: tableNumber,

      customerName: formData.customerName.trim(),

      mobileNumber: formData.mobileNumber,

      items: this.cartService.getCartItems(),

      subtotal: this.bill.subtotal,

      discount: this.bill.discount,

      tax: this.bill.tax,

      totalAmount: this.bill.totalAmount,

      specialInstructions: formData.specialInstructions.trim(),

      orderStatus: "Pending",

      paymentStatus: "Pending",

      orderDate: new Date().toISOString(),
    };

    try {
      this.orderService.placeOrder(order);

      this.cartService.clearCart();

      this.router.navigate(["/customer/order-confirmation", order.orderId]);
    } catch {
      this.errorMessage = "Unable to save your order. Please try again.";

      this.isSubmitting = false;
    }
  }
}
