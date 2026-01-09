import { Routes } from "@angular/router";
import { provideState } from "@ngrx/store";
import * as fromBrand from "./store/brand.reducer";
import { provideEffects } from "@ngrx/effects";
import { BrandEffects } from "./store/brand.effects";

const BRANDS_ROUTES: Routes = [
  {
    path: "",
    loadComponent: () => import("./brands.component"),
    providers: [
      provideState({
        name: fromBrand.brandsFeatureKey,
        reducer: fromBrand.reducer,
      }),
      provideEffects([BrandEffects]),
    ],
    children: [
      {
        path: "",
        loadComponent: () => import("./features/list.component"),
      },
      {
        path: "add",
        loadComponent: () => import("./features/add.component"),
        outlet: "content",
      },
      {
        path: "edit/:id",
        loadComponent: () => import("./features/edit.component"),
        outlet: "content",
      },
    ],
  },
];

export default BRANDS_ROUTES;
