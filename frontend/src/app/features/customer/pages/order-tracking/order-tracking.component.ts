import { Component, OnInit } from "@angular/core";

import { ActivatedRoute } from "@angular/router";

import { Observable, combineLatest, map } from "rxjs";

import { Order } from "../../../../core/model/order.model";

import { OrderService } from "../../../../core/services/order.service";
import { FeedbackService } from "../../../../core/services/feedback.service";
import { TableService } from "../../../../core/services/table.service";

@Component({
  selector: "app-order-tracking",
  templateUrl: "./order-tracking.component.html",
  styleUrls: ["./order-tracking.component.css"],
})
export class OrderTrackingComponent implements OnInit {
  orders$!: Observable<Order[]>;

  expandedOrderId: string | null = null;

  trackingSteps = [
    {
      status: "Pending",
      title: "Order Placed",
      description: "Your order has been submitted.",
      icon: "bi-bag-check",
    },

    {
      status: "Accepted",
      title: "Order Accepted",
      description: "The restaurant has accepted your order.",
      icon: "bi-check-circle",
    },

    {
      status: "Preparing",
      title: "Preparing Your Food",
      description: "The kitchen is preparing your dishes.",
      icon: "bi-fire",
    },

    {
      status: "Ready",
      title: "Food Ready",
      description: "Your food is ready to be served.",
      icon: "bi-bell",
    },

    {
      status: "Served",
      title: "Food Served",
      description: "Enjoy your meal!",
      icon: "bi-emoji-smile",
    },
  ];

constructor(
  public orderService: OrderService,
  private tableService: TableService,
  private route: ActivatedRoute,
  public feedbackService: FeedbackService
) {}

  ngOnInit(): void {
    this.expandedOrderId = this.route.snapshot.queryParamMap.get("orderId");

    this.orders$ = combineLatest([
      this.orderService.orders$,

      this.tableService.tableNumber$,
    ]).pipe(
      map(([orders, tableNumber]) => {
        if (!tableNumber) {
          return [];
        }

        return orders.filter((order) => order.tableNumber === tableNumber);
      }),
    );
  }

  // Get current step number

  getCurrentStep(status: string): number {
    return this.trackingSteps.findIndex((step) => step.status === status);
  }

  // Show or hide order details

  toggleDetails(orderId: string): void {
    this.expandedOrderId = this.expandedOrderId === orderId ? null : orderId;
  }

  orderStatuses: Order['orderStatus'][] = [
  'Pending',
  'Accepted',
  'Preparing',
  'Ready',
  'Served',
  'Cancelled'
];

changeOrderStatus(
  orderId: string,
  status: Order['orderStatus']
): void {

  this.orderService.updateOrderStatus(
    orderId,
    status
  );

  console.log('Order status updated:', status);

}
}
