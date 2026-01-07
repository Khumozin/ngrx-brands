import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';






const routes: Routes = [
    { path: 'list', loadComponent: () => import('./components/brand-list/brand-list.component').then(m => m.BrandListComponent) },
    { path: 'add', loadComponent: () => import('./components/brand-add/brand-add.component').then(m => m.BrandAddComponent) },
    { path: 'edit/:id', loadComponent: () => import('./components/brand-edit/brand-edit.component').then(m => m.BrandEditComponent) },
    { path: 'get/:id', loadComponent: () => import('./components/brand/brand.component').then(m => m.BrandComponent) }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class BrandsRoutingModule { }