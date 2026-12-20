import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

import { Feedback } from '../model/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private feedbackSubject =
    new BehaviorSubject<Feedback[]>([]);

  feedback$ = this.feedbackSubject.asObservable();

  constructor() {

    this.loadFeedback();

  }

  // Load saved feedback

  private loadFeedback(): void {

    try {

      const savedFeedback =
        sessionStorage.getItem('restaurant_feedback');

      const feedbackList: Feedback[] =
        savedFeedback
          ? JSON.parse(savedFeedback)
          : [];

      this.feedbackSubject.next(feedbackList);

    } catch {

      this.feedbackSubject.next([]);

    }

  }

  // Generate feedback ID

  generateFeedbackId(): string {

    return 'FB-' + Date.now();

  }

  // Submit feedback

  submitFeedback(feedback: Feedback): boolean {

    const existingFeedback =
      this.getFeedbackByOrderId(feedback.orderId);

    if (existingFeedback) {
      return false;
    }

    const updatedFeedback = [
      feedback,
      ...this.feedbackSubject.value
    ];

    sessionStorage.setItem(
      'restaurant_feedback',
      JSON.stringify(updatedFeedback)
    );

    this.feedbackSubject.next(updatedFeedback);

    return true;

  }

  // Get all feedback

  getAllFeedback(): Feedback[] {

    return this.feedbackSubject.value;

  }

  // Get feedback by order ID

  getFeedbackByOrderId(
    orderId: string
  ): Feedback | undefined {

    return this.feedbackSubject.value.find(
      feedback => feedback.orderId === orderId
    );

  }

  // Check whether feedback already exists

  hasFeedback(orderId: string): boolean {

    return this.feedbackSubject.value.some(
      feedback => feedback.orderId === orderId
    );

  }

  // Calculate average rating of a dish

  getAverageRating(foodId: number): number {

    const ratings = this.feedbackSubject.value

      .flatMap(feedback => feedback.dishFeedback)

      .filter(item => item.foodId === foodId)

      .map(item => item.rating);

    if (ratings.length === 0) {
      return 0;
    }

    const total = ratings.reduce(
      (sum, rating) => sum + rating,
      0
    );

    return Number(
      (total / ratings.length).toFixed(1)
    );

  }

}
