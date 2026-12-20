import { Component, OnInit } from "@angular/core";

import { ActivatedRoute } from "@angular/router";

import { Order } from "../../../../core/model/order.model";

import { Feedback, DishFeedback } from "../../../../core/model/feedback.model";

import { OrderService } from "../../../../core/services/order.service";

import { FeedbackService } from "../../../../core/services/feedback.service";

import { TableService } from "../../../../core/services/table.service";

@Component({
  selector: "app-feedback",
  templateUrl: "./feedback.component.html",
  styleUrls: ["./feedback.component.css"],
})
export class FeedbackComponent implements OnInit {
  order?: Order;

  dishFeedback: DishFeedback[] = [];

  overallRating: number = 0;

  overallComment: string = "";

  isSubmitted: boolean = false;

  alreadySubmitted: boolean = false;

  errorMessage: string = "";

  validationMessage: string = "";

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private feedbackService: FeedbackService,
    private tableService: TableService,
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const orderId = params.get("orderId");

      this.resetFeedback();

      if (!orderId) {
        this.errorMessage = "Please select an order to give feedback.";

        return;
      }

      this.getOrderDetails(orderId);
    });
  }

  // Reset component data

  resetFeedback(): void {
    this.order = undefined;

    this.dishFeedback = [];

    this.overallRating = 0;

    this.overallComment = "";

    this.errorMessage = "";

    this.validationMessage = "";

    this.isSubmitted = false;

    this.alreadySubmitted = false;
  }

  // Get selected order

  getOrderDetails(orderId: string): void {
    const selectedOrder = this.orderService.getOrderById(orderId);

    const tableNumber = this.tableService.getTableNumber();

    if (!selectedOrder || selectedOrder.tableNumber !== tableNumber) {
      this.errorMessage = "Order details not found.";

      return;
    }

    if (selectedOrder.orderStatus !== "Served") {
      this.errorMessage = "Feedback is available after your food is served.";

      return;
    }

    this.order = selectedOrder;

    const existingFeedback = this.feedbackService.getFeedbackByOrderId(orderId);

    if (existingFeedback) {
      this.dishFeedback = existingFeedback.dishFeedback;

      this.overallRating = existingFeedback.overallRating;

      this.overallComment = existingFeedback.overallComment;

      this.alreadySubmitted = true;

      return;
    }

    this.createDishFeedback();
  }

  // Create one rating entry per distinct dish

  createDishFeedback(): void {
    if (!this.order) {
      return;
    }

    const uniqueFoods = new Map(
      this.order.items.map((item) => [item.food.id, item.food]),
    );

    this.dishFeedback = Array.from(uniqueFoods.values()).map((food) => ({
      foodId: food.id,

      foodName: food.name,

      rating: 0,

      comment: "",
    }));
  }

  // Get dish image

  getFoodImage(foodId: number): string {
    const item = this.order?.items.find((item) => item.food.id === foodId);

    return item?.food.image || "";
  }

  // Submit feedback

  submitFeedback(): void {
    this.validationMessage = "";

    if (!this.order || this.isSubmitted || this.alreadySubmitted) {
      return;
    }

    const unratedDish = this.dishFeedback.some((dish) => dish.rating === 0);

    if (unratedDish) {
      this.validationMessage = "Please provide a rating for each dish.";

      return;
    }

    if (this.overallRating === 0) {
      this.validationMessage = "Please rate your overall dining experience.";

      return;
    }

    const feedback: Feedback = {
      feedbackId: this.feedbackService.generateFeedbackId(),

      orderId: this.order.orderId,

      tableNumber: this.order.tableNumber,

      customerName: this.order.customerName,

      dishFeedback: this.dishFeedback.map((dish) => ({
        ...dish,
        comment: dish.comment.trim(),
      })),

      overallRating: this.overallRating,

      overallComment: this.overallComment.trim(),

      createdAt: new Date().toISOString(),
    };

    try {
      const success = this.feedbackService.submitFeedback(feedback);

      if (success) {
        this.isSubmitted = true;

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        this.validationMessage = "Feedback already submitted for this order.";
      }
    } catch {
      this.validationMessage = "Unable to save feedback. Please try again.";
    }
  }
}
