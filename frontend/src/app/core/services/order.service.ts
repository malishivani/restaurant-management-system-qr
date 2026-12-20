import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

import { Order } from '../model/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private ordersSubject =
    new BehaviorSubject<Order[]>([]);

  orders$ = this.ordersSubject.asObservable();

  constructor() {
    this.loadOrders();
  }

  // Load orders from session storage

  private loadOrders(): void {

    try {

      const savedOrders =
        sessionStorage.getItem('restaurant_orders');

      const orders: Order[] =
        savedOrders ? JSON.parse(savedOrders) : [];

      this.ordersSubject.next(orders);

    } catch {

      this.ordersSubject.next([]);

    }

  }

  // Save orders

  private saveOrders(orders: Order[]): void {

    sessionStorage.setItem(
      'restaurant_orders',
      JSON.stringify(orders)
    );

    this.ordersSubject.next(orders);

  }

  // Generate order ID

  generateOrderId(): string {

    return 'ORD-' + Date.now();

  }

  // Place new order

  placeOrder(order: Order): void {

    const orders = [
      order,
      ...this.ordersSubject.value
    ];

    this.saveOrders(orders);

  }

  // Get all orders

  getOrders(): Order[] {

    return this.ordersSubject.value;

  }

  // Get order by ID

  getOrderById(orderId: string): Order | undefined {

    return this.ordersSubject.value.find(
      order => order.orderId === orderId
    );

  }

  // Get orders by table

  getOrdersByTable(tableNumber: string): Order[] {

    return this.ordersSubject.value.filter(
      order => order.tableNumber === tableNumber
    );

  }

  // Get observable orders by table

  getTableOrders$(
    tableNumber: string
  ): Observable<Order[]> {

    return this.orders$.pipe(

      map(orders =>
        orders.filter(
          order => order.tableNumber === tableNumber
        )
      )

    );

  }

  // Update order status

  updateOrderStatus(
    orderId: string,
    status: Order['orderStatus']
  ): void {

    const updatedOrders =
      this.ordersSubject.value.map(order => {

        if (order.orderId === orderId) {

          return {
            ...order,
            orderStatus: status
          };

        }

        return order;

      });

    this.saveOrders(updatedOrders);

  }

  // Update payment status

  updatePaymentStatus(
    orderId: string,
    status: Order['paymentStatus']
  ): void {

    const updatedOrders =
      this.ordersSubject.value.map(order => {

        if (order.orderId === orderId) {

          return {
            ...order,
            paymentStatus: status
          };

        }

        return order;

      });

    this.saveOrders(updatedOrders);

  }

  // Estimated preparation time

  getPreparationTime(order: Order): number {

    if (!order.items.length) {
      return 0;
    }

    return Math.max(
      ...order.items.map(
        item => item.food.preparationTime
      )
    );

  }
  completeDemoPayment(
  orderId: string,
  paymentMethod: 'UPI' | 'Card',
  transactionId: string,
  paymentDate: string
): void {

  const updatedOrders =
    this.ordersSubject.value.map(order => {

      if (
        order.orderId === orderId &&
        order.orderStatus === 'Served' &&
        order.paymentStatus === 'Pending'
      ) {

        return {

          ...order,

          paymentStatus: 'Demo Paid' as const,

          paymentMethod: paymentMethod,

          transactionId: transactionId,

          paymentDate: paymentDate

        };

      }

      return order;

    });

  this.saveOrders(updatedOrders);

}

}
