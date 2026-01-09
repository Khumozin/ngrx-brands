import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
} from "@angular/core";
import { Store } from "@ngrx/store";
import { BrandState } from "../store/brand.reducer";
import { addBrand } from "../store/brand.actions";
import { Brand } from "../data/brand.model";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmInputImports } from "@spartan-ng/helm/input";
import { HlmFieldImports } from "@spartan-ng/helm/field";
import { HlmTextareaImports } from "@spartan-ng/helm/textarea";
import { NonNullableFormBuilder, ReactiveFormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-add",
  imports: [
    HlmButtonImports,
    HlmInputImports,
    HlmTextareaImports,
    HlmFieldImports,
    ReactiveFormsModule,
    RouterLink,
  ],
  template: `
    <form [formGroup]="form" (ngSubmit)="saveBrand()">
      <div hlmFieldGroup>
        <fieldset hlmFieldSet>
          <legend hlmFieldLegend>Brand</legend>
          <p hlmFieldDescription>Add a new brand</p>

          <div hlmFieldGroup>
            <div hlmField>
              <label hlmFieldLabel for="name">Name</label>
              <input
                hlmInput
                placeholder="Nike"
                id="name"
                formControlName="name"
              />
            </div>
            <div hlmField>
              <label hlmFieldLabel for="description">Description</label>
              <textarea
                hlmTextarea
                class="resize-none"
                id="description"
                formControlName="description"
              ></textarea>
            </div>
          </div>
        </fieldset>
        <div hlmField orientation="horizontal">
          <button hlmBtn type="submit">Submit</button>
          <button hlmBtn variant="outline" type="button" routerLink="/">
            Cancel
          </button>
        </div>
      </div>
    </form>
  `,
  styles: ``,
  host: {
    class: "w-full max-w-md",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AddComponent {
  private store = inject<Store<BrandState>>(Store);
  private fb = inject(NonNullableFormBuilder);

  form = this.fb.group({
    name: "",
    description: "",
    dateCreated: new Date().toISOString(),
    dateUpdated: new Date().toISOString(),
  });

  saveBrand() {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const brand = this.form.getRawValue() as Brand;

    this.store.dispatch(addBrand({ brand }));
  }
}
