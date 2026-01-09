import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  OnInit,
} from "@angular/core";
import { select, Store } from "@ngrx/store";
import { BrandState } from "../store/brand.reducer";
import { selectedBrand } from "../store/brand.selectors";
import { loadBrand, updateBrand } from "../store/brand.actions";
import { Update } from "@ngrx/entity";
import { Brand } from "../data/brand.model";
import { NonNullableFormBuilder, ReactiveFormsModule } from "@angular/forms";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmFieldImports } from "@spartan-ng/helm/field";
import { HlmInputImports } from "@spartan-ng/helm/input";
import { HlmTextareaImports } from "@spartan-ng/helm/textarea";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-edit",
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
          <p hlmFieldDescription>Update an existing brand</p>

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
export default class EditComponent {
  private store = inject<Store<BrandState>>(Store);
  private fb = inject(NonNullableFormBuilder);

  readonly id = input.required<string>();

  private readonly brand = this.store.selectSignal(selectedBrand);

  form = this.fb.group({
    id: "",
    name: "",
    description: "",
    dateCreated: "",
    dateUpdated: new Date().toISOString(),
  });

  constructor() {
    this.store.dispatch(() => loadBrand({ id: this.id() }));

    effect(() => {
      const brand = this.brand();

      if (brand) {
        this.form.patchValue(brand);
      }
    });
  }

  saveBrand(): void {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const brand: Update<Brand> = {
      id: this.id(),
      changes: this.form.getRawValue(),
    };

    this.store.dispatch(updateBrand({ brand }));
  }
}
