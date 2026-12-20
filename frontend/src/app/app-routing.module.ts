import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path:'',
    redirectTo:'customer/home',
    pathMatch:'full'
  },
  {
    path:'customer',
    loadChildren:()=>
      import('./features/customer/customer.module')
     .then(m=>m.CustomerModule)
  },
  {
    path:'admin',
    loadChildren:()=>
      import('./features/admin/admin.module')
     .then(m=>m.AdminModule)
  },
  {
    path:'kitchen',
    loadChildren:()=>
      import('./features/kitchen/kitchen.module')
     .then(m=>m.KitchenModule)
  },
  {
    path:'auth',
    loadChildren:()=>
      import('./features/auth/auth.module')
     .then(m=>m.AuthModule)
  },
  {
    path:'**',
    redirectTo:'customer/home'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
