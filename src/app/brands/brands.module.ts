import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatLegacyMenuModule as MatMenuModule } from '@angular/material/legacy-menu';
import { MatLegacyProgressSpinnerModule as MatProgressSpinnerModule } from '@angular/material/legacy-progress-spinner';
import { MatLegacySnackBarModule as MatSnackBarModule } from '@angular/material/legacy-snack-bar';
import { MatLegacyTableModule as MatTableModule } from '@angular/material/legacy-table';

import { BrandsRoutingModule } from './brands-routing.module';
import { BrandAddComponent } from './components/brand-add/brand-add.component';
import { BrandEditComponent } from './components/brand-edit/brand-edit.component';
import { BrandListComponent } from './components/brand-list/brand-list.component';
import { BrandComponent } from './components/brand/brand.component';
import { StoreModule } from '@ngrx/store';
import * as fromBrand from './store/brand.reducer';
import { EffectsModule } from '@ngrx/effects';
import { BrandEffects } from './store/brand.effects';

@NgModule({
  declarations: [
    BrandComponent,
    BrandAddComponent,
    BrandEditComponent,
    BrandListComponent
  ],
  imports: [
    CommonModule,
    BrandsRoutingModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatSnackBarModule,
    StoreModule.forFeature(fromBrand.brandsFeatureKey, fromBrand.reducer),
    EffectsModule.forFeature([BrandEffects])
  ],
  exports: [
    BrandComponent,
    BrandAddComponent,
    BrandEditComponent,
    BrandListComponent
  ]
})
export class BrandsModule { }
