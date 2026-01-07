import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Update } from '@ngrx/entity';
import { select, Store } from '@ngrx/store';
import { Subscription } from 'rxjs';

import { Brand } from '../../models/brand.model';
import { updateBrand } from '../../store/brand.actions';
import { BrandState } from '../../store/brand.reducer';
import { selectedBrand } from '../../store/brand.selectors';
import { MatFormField, MatLabel, MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-brand-edit',
    templateUrl: './brand-edit.component.html',
    styleUrls: ['./brand-edit.component.scss'],
    imports: [ReactiveFormsModule, MatFormField, MatLabel, MatInput, MatButton]
})
export class BrandEditComponent implements OnInit, OnDestroy {

  form: UntypedFormGroup;
  brand: Brand;
  isLoading: boolean = true;
  brandSub: Subscription;

  constructor(
    private store: Store<BrandState>
  ) { }

  ngOnInit(): void {
    this.generateForm();
    this.getBrand();
  }

  ngOnDestroy(): void {
    if (this.brandSub) {
      this.brandSub.unsubscribe();
    }
  }

  generateForm() {
    this.form = new UntypedFormGroup({
      'Name': new UntypedFormControl(null, Validators.required),
      'Description': new UntypedFormControl(null, Validators.required)
    });
  }

  onEdit() {
    if (this.form.valid) {
      const data: Brand = this.form.value;
      this.brand.Name = data.Name;
      this.brand.Description = data.Description;

      const changes: Update<Brand> = {
        id: this.brand.ID,
        changes: this.brand
      }

      this.store.dispatch(updateBrand({ brand: changes }));
    }
  }

  getBrand(): void {
    this.brandSub = this.store.pipe(select(selectedBrand))
      .subscribe(ii => {
        this.brand = Object.assign(new Brand(), ii);
        this.form.controls['Name'].patchValue(ii.Name);
        this.form.controls['Description'].patchValue(ii.Description);
      });
  }

}
