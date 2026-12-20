import { Component } from '@angular/core';

import { CartService }
  from '../../../core/services/cart.service';

@Component({
  selector: 'app-bottom-nav',
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.css']
})
export class BottomNavComponent {

  constructor(public cartService: CartService) {}

  navItems = [
    {
      id: 1,
      name: 'Home',
      icon: 'bi-house-door',
      route: '/customer/home'
    },
    {
      id: 2,
      name: 'Menu',
      icon: 'bi-grid',
      route: '/customer/menu'
    },
    {
      id: 3,
      name: 'Cart',
      icon: 'bi-bag',
      route: '/customer/cart'
    },
    {
      id: 4,
      name: 'My Orders',
      icon: 'bi-receipt',
      route: '/customer/order-tracking'
    }
  ];

}
