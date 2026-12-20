import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule} from '@angular/router';
import {FormsModule, ReactiveFormsModule } from '@angular/forms'

import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { FoodCardComponent } from './components/food-card/food-card.component';
import { LoaderComponent } from './components/loader/loader.component';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';
import { StarRatingComponent } from './components/star-rating/star-rating.component';



@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    FoodCardComponent,
    LoaderComponent,
    BottomNavComponent,
    StarRatingComponent
  ],
  imports: [
    CommonModule,
      RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
     CommonModule,
      RouterModule,
    FormsModule,
    ReactiveFormsModule,
    NavbarComponent,
    FooterComponent,
    FoodCardComponent,
    LoaderComponent,
    BottomNavComponent,
    StarRatingComponent
  ]
})
export class SharedModule { }
