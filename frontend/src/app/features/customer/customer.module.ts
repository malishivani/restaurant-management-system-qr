import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { SharedModule } from '../../shared/shared.module';


import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { DishDetailsComponent } from './pages/dish-details/dish-details.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { OrderTrackingComponent } from './pages/order-tracking/order-tracking.component';
import { FeedbackComponent } from './pages/feedback/feedback.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { CustomerLayoutComponent } from './layout/customer-layout/customer-layout.component';
import { OrderConfirmationComponent } from './pages/order-confirmation/order-confirmation.component';


@NgModule({
  declarations: [
    HomeComponent,
    MenuComponent,
    DishDetailsComponent,
    CartComponent,
    CheckoutComponent,
    OrderTrackingComponent,
    FeedbackComponent,
    PaymentComponent,
    CustomerLayoutComponent,
    OrderConfirmationComponent
  ],
  imports: [
    CommonModule,
       CustomerRoutingModule,
    SharedModule
  ]
})
export class CustomerModule { }
