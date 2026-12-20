import { Component } from '@angular/core';
import { TableService } from '../../../core/services/table.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  restaurantName = 'Saffron Kitchen';

  constructor(
    public tableService: TableService,
    public cartService: CartService
  ) {}

}
