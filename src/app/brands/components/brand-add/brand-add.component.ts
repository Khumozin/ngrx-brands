import { Component, OnInit, inject } from "@angular/core";
import {
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { Store } from "@ngrx/store";

import { BrandService } from "../../services/brand.service";
import { addBrand } from "../../store/brand.actions";
import { BrandState } from "../../store/brand.reducer";
import { MatFormField, MatLabel, MatInput } from "@angular/material/input";
import { MatButton } from "@angular/material/button";

@Component({
  selector: "app-brand-add",
  templateUrl: "./brand-add.component.html",
  styleUrls: ["./brand-add.component.scss"],
  imports: [ReactiveFormsModule, MatFormField, MatLabel, MatInput, MatButton],
})
export class BrandAddComponent implements OnInit {
  private brandService = inject(BrandService);
  private store = inject<Store<BrandState>>(Store);

  form: UntypedFormGroup;

  ngOnInit(): void {
    this.generateForm();
  }

  generateForm() {
    this.form = new UntypedFormGroup({
      Name: new UntypedFormControl(null, Validators.required),
      Description: new UntypedFormControl(null, Validators.required),
    });
  }

  onAdd() {
    if (this.form.valid) {
      this.store.dispatch(addBrand({ brand: this.form.value }));
    }
  }
}
