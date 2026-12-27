import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { HomeComponent } from "./pages/home/home.component";
import { MenuComponent } from "./pages/menu/menu.component";
import { DishDetailsComponent } from "./pages/dish-details/dish-details.component";
import { CartComponent } from "./pages/cart/cart.component";
import { CheckoutComponent } from "./pages/checkout/checkout.component";
import { OrderTrackingComponent } from "./pages/order-tracking/order-tracking.component";
import { FeedbackComponent } from "./pages/feedback/feedback.component";
import { PaymentComponent } from "./pages/payment/payment.component";
import { CustomerLayoutComponent } from "./layout/customer-layout/customer-layout.component";
import { OrderConfirmationComponent } from "./pages/order-confirmation/order-confirmation.component";

const routes: Routes = [
  {
    path: "",
    component: CustomerLayoutComponent,
    children: [
      {
        path: "",
        redirectTo: "home",
        pathMatch: "full",
      },
      {
        path: "home",
        component: HomeComponent,
      },
      {
        path: "menu",
        component: MenuComponent,
      },
      {
        path: "dish/:id",
        component: DishDetailsComponent,
      },
      {
        path: "cart",
        component: CartComponent,
      },
      {
        path: "checkout",
        component: CheckoutComponent,
      },
      {
        path: "order-tracking",
        component: OrderTrackingComponent,
      },
      {
        path: "feedback",
        component: FeedbackComponent,
      },
      {
        path: "payment",
        component: PaymentComponent,
      },
      {
        path: "order-confirmation/:id",
        component: OrderConfirmationComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerRoutingModule {}
