import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';

import { Brand } from '../data/brand.model';
import { addBrand } from '../store/brand.actions';
import { BrandState } from '../store/brand.reducer';

@Component({
  selector: "app-add",
  imports: [
    HlmButtonImports,
    HlmInputImports,
    HlmTextareaImports,
    HlmFieldImports,
    HlmCardImports,
    ReactiveFormsModule,
    RouterLink,
  ],
  template: `
    <section class="w-full max-w-sm" hlmCard>
      <div hlmCardContent>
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
      </div>
    </section>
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
