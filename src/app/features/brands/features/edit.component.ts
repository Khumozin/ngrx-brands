import { ChangeDetectionStrategy, Component, DestroyRef, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Update } from '@ngrx/entity';
import { Store } from '@ngrx/store';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmTextareaImports } from '@spartan-ng/helm/textarea';
import { filter } from 'rxjs';

import { Brand } from '../data/brand.model';
import { loadBrand, updateBrand } from '../store/brand.actions';
import { BrandState } from '../store/brand.reducer';
import { selectedBrand } from '../store/brand.selectors';

@Component({
  selector: "app-edit",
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
      </div>
    </section>
  `,
  styles: ``,
  host: {
    class: "w-full max-w-md",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class EditComponent {
  private readonly store = inject<Store<BrandState>>(Store);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  readonly id = input.required<string>();

  form = this.fb.group({
    id: "",
    name: "",
    description: "",
    dateCreated: "",
    dateUpdated: new Date().toISOString(),
  });

  constructor() {
    this.store.dispatch(() => loadBrand({ id: this.id() }));

    this.store
      .select(selectedBrand)
      .pipe(
        filter((brand): brand is Brand => !!brand),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((brand) => {
        this.form.patchValue(brand, { emitEvent: false });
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
