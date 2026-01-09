import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBadgeCheck, lucideChevronRight, lucideTrash } from '@ng-icons/lucide';
import { Store } from '@ngrx/store';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmIconImports } from '@spartan-ng/helm/icon';
import { HlmItemImports } from '@spartan-ng/helm/item';

import { deleteBrand, loadBrands } from '../store/brand.actions';
import { BrandState } from '../store/brand.reducer';
import { selectBrands } from '../store/brand.selectors';

@Component({
  selector: "app-list",
  imports: [
    HlmItemImports,
    HlmButtonImports,
    NgIcon,
    HlmIconImports,
    RouterLink,
    RouterLinkActive,
  ],
  providers: [
    provideIcons({ lucideBadgeCheck, lucideChevronRight, lucideTrash }),
  ],
  template: `
    <button hlmBtn [routerLink]="['/', { outlets: { content: ['add'] } }]">
      Add Brand
    </button>

    @for (brand of brands(); track brand.id) {
    <div
      hlmItem
      variant="outline"
      size="sm"
      [routerLink]="['/', { outlets: { content: ['edit', brand.id] } }]"
      routerLinkActive="selected-brand"
      #rla="routerLinkActive"
    >
      <div hlmItemMedia>
        @if (rla.isActive) {
        <ng-icon hlm name="lucideBadgeCheck" size="20px" />
        }
      </div>
      <div hlmItemContent>
        <div hlmItemTitle>{{ brand.name }}</div>
      </div>
      <div hlmItemActions>
        <button
          hlmBtn
          variant="outline"
          size="sm"
          (click)="deleteBrand(brand.id); $event.stopPropagation()"
        >
          <ng-icon hlm name="lucideTrash" size="sm" />
        </button>

        <button
          hlmBtn
          variant="outline"
          size="sm"
        >
          <ng-icon hlm name="lucideChevronRight" size="sm" />
        </button>
      </div>
    </div>
    }
  `,
  styles: ``,
  host: {
    class: "flex w-full max-w-md flex-col gap-4",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ListComponent {
  private readonly store = inject<Store<BrandState>>(Store);

  protected readonly brands = this.store.selectSignal(selectBrands);

  constructor() {
    this.store.dispatch(loadBrands());
  }

  deleteBrand(id: string): void {
    this.store.dispatch(deleteBrand({ id }));
  }
}
