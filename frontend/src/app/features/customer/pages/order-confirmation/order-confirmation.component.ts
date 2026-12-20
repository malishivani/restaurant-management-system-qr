import { Component, OnInit } from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { Order }
  from '../../../../core/model/order.model';

import { OrderService }
  from '../../../../core/services/order.service';

import { TableService }
  from '../../../../core/services/table.service';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.css']
})
export class OrderConfirmationComponent implements OnInit {

  order?: Order;

  preparationTime: number = 0;

  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private tableService: TableService
  ) {}

  ngOnInit(): void {

    this.getOrderDetails();

  }

  getOrderDetails(): void {

    this.route.paramMap.subscribe(params => {

      const orderId = params.get('id');

      const tableNumber =
        this.tableService.getTableNumber();

      this.order = undefined;

      this.errorMessage = '';

      if (!orderId || !tableNumber) {

        this.errorMessage =
          'Unable to identify your order.';

        return;

      }

      const selectedOrder =
        this.orderService.getOrderById(orderId);

      if (
        !selectedOrder ||
        selectedOrder.tableNumber !== tableNumber
      ) {

        this.errorMessage =
          'Order details not found.';

        return;

      }

      this.order = selectedOrder;

      this.preparationTime =
        this.orderService.getPreparationTime(
          selectedOrder
        );

    });

  }

}
