import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { select, Store } from "@ngrx/store";
import { BrandState } from "../store/brand.reducer";
import { deleteBrand, loadBrands } from "../store/brand.actions";
import { selectBrands, selectedBrand } from "../store/brand.selectors";
import { AsyncPipe } from "@angular/common";
import { NgIcon, provideIcons } from "@ng-icons/core";
import {
  lucideBadgeCheck,
  lucideChevronRight,
  lucideTrash,
} from "@ng-icons/lucide";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmIconImports } from "@spartan-ng/helm/icon";
import { HlmItemImports } from "@spartan-ng/helm/item";
import { Brand } from "../data/brand.model";
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: "app-list",
  imports: [
    HlmItemImports,
    HlmButtonImports,
    NgIcon,
    HlmIconImports,
    RouterLink,
  ],
  providers: [
    provideIcons({ lucideBadgeCheck, lucideChevronRight, lucideTrash }),
  ],
  template: `
    <button hlmBtn [routerLink]="['/', { outlets: { content: ['add'] } }]">
      Add Brand
    </button>

    @for (brand of brands(); track brand.id) {
    <div hlmItem variant="outline" size="sm">
      <div hlmItemMedia>
        @if (brand.id === selectedBrand()?.id) {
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
          (click)="deleteBrand(brand.id)"
        >
          <ng-icon hlm name="lucideTrash" size="sm" />
        </button>

        <button
          hlmBtn
          variant="outline"
          size="sm"
          [routerLink]="['/', { outlets: { content: ['edit', brand.id] } }]"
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
  protected readonly selectedBrand = this.store.selectSignal(selectedBrand);

  constructor() {
    this.store.dispatch(loadBrands());
  }

  deleteBrand(id: string): void {
    this.store.dispatch(deleteBrand({ id }));
  }
}
