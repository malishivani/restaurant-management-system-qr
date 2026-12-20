export interface DishFeedback {

  foodId: number;

  foodName: string;

  rating: number;

  comment: string;

}

export interface Feedback {

  feedbackId: string;

  orderId: string;

  tableNumber: string;

  customerName: string;

  dishFeedback: DishFeedback[];

  overallRating: number;

  overallComment: string;

  createdAt: string;

}
