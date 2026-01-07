import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './shared/components/home/home.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'brand',
    loadChildren: () => import('../app/brands/brands.module').then(m => m.BrandsModule)
  },
  { path: '', component: HomeComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
