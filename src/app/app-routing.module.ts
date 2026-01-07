import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';




const routes: Routes = [
  { path: '', loadComponent: () => import('./shared/components/home/home.component').then(m => m.HomeComponent) },
  {
    path: 'brand',
    loadChildren: () => import('../app/brands/brands.module').then(m => m.BrandsModule)
  },
  { path: '', loadComponent: () => import('./shared/components/home/home.component').then(m => m.HomeComponent) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
