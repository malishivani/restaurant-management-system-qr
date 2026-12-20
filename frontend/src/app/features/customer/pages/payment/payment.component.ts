import { Component, OnInit, OnDestroy } from "@angular/core";

import { ActivatedRoute } from "@angular/router";

import { Subscription } from "rxjs";

import { Order } from "../../../../core/model/order.model";

import { OrderService } from "../../../../core/services/order.service";

import { PaymentService } from "../../../../core/services/payment.service";

import { TableService } from "../../../../core/services/table.service";

@Component({
  selector: "app-payment",
  templateUrl: "./payment.component.html",
  styleUrls: ["./payment.component.css"],
})
export class PaymentComponent implements OnInit, OnDestroy {
  order?: Order;

  selectedMethod: "UPI" | "Card" | "Cash" = "UPI";

  isProcessing: boolean = false;

  paymentSuccess: boolean = false;

  cashSelected: boolean = false;

  errorMessage: string = "";

  paymentError: string = "";

  private paymentSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private tableService: TableService,
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const orderId = params.get("orderId");

      this.paymentSubscription?.unsubscribe();

      this.order = undefined;
      this.errorMessage = "";
      this.paymentError = "";
      this.paymentSuccess = false;
      this.cashSelected = false;
      this.isProcessing = false;

      if (!orderId) {
        this.errorMessage = "Please select an order to pay.";

        return;
      }

      this.getOrderDetails(orderId);
    });
  }

  // Get order information

  getOrderDetails(orderId: string): void {
    const selectedOrder = this.orderService.getOrderById(orderId);

    const tableNumber = this.tableService.getTableNumber();

    if (!selectedOrder || selectedOrder.tableNumber !== tableNumber) {
      this.errorMessage = "Order details not found.";

      return;
    }

    if (selectedOrder.orderStatus !== "Served") {
      this.errorMessage = "Payment is available after food is served.";

      return;
    }

    this.order = selectedOrder;

    this.paymentSuccess =
      selectedOrder.paymentStatus === "Paid" ||
      selectedOrder.paymentStatus === "Demo Paid";
  }

  // Select payment method

  selectPaymentMethod(method: "UPI" | "Card" | "Cash"): void {
    if (this.isProcessing) {
      return;
    }

    this.selectedMethod = method;

    this.cashSelected = false;

    this.paymentError = "";
  }

  // Process payment

  makePayment(): void {
    if (
      !this.order ||
      this.isProcessing ||
      this.order.paymentStatus !== "Pending"
    ) {
      return;
    }

    if (this.selectedMethod === "Cash") {
      this.cashSelected = true;

      return;
    }

    this.isProcessing = true;

    this.paymentError = "";

    const orderId = this.order.orderId;

    this.paymentSubscription = this.paymentService
      .processPayment(
        this.order.totalAmount,

        this.selectedMethod,
      )
      .subscribe({
        next: (response) => {
          this.isProcessing = false;

          if (!response.success) {
            this.paymentError = "Payment failed. Please try again.";

            return;
          }

          try {
            this.orderService.completeDemoPayment(
              orderId,

              response.method,

              response.transactionId,

              response.paymentDate,
            );

            this.getOrderDetails(orderId);

            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          } catch {
            this.paymentError = "Unable to save payment details.";
          }
        },

        error: () => {
          this.isProcessing = false;

          this.paymentError = "Something went wrong. Please try again.";
        },
      });
  }

  // Print or download bill

  printBill(): void {
    window.print();
  }

  ngOnDestroy(): void {
    this.paymentSubscription?.unsubscribe();
  }
}
