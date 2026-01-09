import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { toast } from 'ngx-sonner';
import { of } from 'rxjs';
import { catchError, concatMap, map, mergeMap, tap } from 'rxjs/operators';

import { BrandService } from '../data/internal/brand.service';
import * as fromBrandActions from './brand.actions';

@Injectable()
export class BrandEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);
  private brandService = inject(BrandService);


  createBrand$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBrandActions.addBrand),
      mergeMap(action => this.brandService.createBrand(action.brand)
        .pipe(
          map(brand => {
            toast.success('Brand has been created', {
              description: new Date().toLocaleString('en-ZA', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              })
            });
            this.router.navigate(['']);
            return fromBrandActions.addBrandSuccess({ brand });
          }),
          catchError(error => {
            toast.error('Failed to create brand', {
              description: error.message || 'An error occurred while creating the brand'
            });
            return of(fromBrandActions.addBrandFailure({ error }));
          })
        )
      )
    )
  );

  loadBrands$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBrandActions.loadBrands),
      mergeMap(action => this.brandService.getBrands()
        .pipe(
          map(brands => fromBrandActions.loadBrandsSuccess({ brands })),
          catchError(error => {
            toast.error('Failed to load brands', {
              description: error.message || 'An error occurred while loading brands'
            });
            return of(fromBrandActions.loadBrandsFailure({ error }));
          })
        )
      )
    )
  );

  loadBrand$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBrandActions.loadBrand),
      mergeMap(action => this.brandService.getBrandByID(action.id)
        .pipe(
          map(brand => fromBrandActions.loadBrandSuccess({ selectedBrand: brand })),
          catchError(error => {
            toast.error('Failed to load brand', {
              description: error.message || 'An error occurred while loading the brand'
            });
            return of(fromBrandActions.loadBrandFailure({ error }));
          })
        )
      )
    )
  );

  updateBrand$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(fromBrandActions.updateBrand),
        concatMap(action => this.brandService
          .updateBrand(
            action.brand.id,
            action.brand.changes
          )
          .pipe(
            tap(() => {
              toast.success('Brand has been updated', {
                description: new Date().toLocaleString('en-ZA', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                })
              });
              this.router.navigate(['']);
            }),
            catchError(error => {
              toast.error('Failed to update brand', {
                description: error.message || 'An error occurred while updating the brand'
              });
              throw error;
            })
          )
        )
      ),
    { dispatch: false }
  );

  deleteBrand$ = createEffect(() =>
    this.actions$.pipe(
      ofType(fromBrandActions.deleteBrand),
      mergeMap(action =>
        this.brandService.deleteBrand(action.id)
          .pipe(
            map(() => {
              toast.success('Brand has been deleted', {
                description: new Date().toLocaleString('en-ZA', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                })
              });
              return fromBrandActions.deleteBrandSuccess({ id: action.id });
            }),
            catchError(error => {
              toast.error('Failed to delete brand', {
                description: error.message || 'An error occurred while deleting the brand'
              });
              return of(fromBrandActions.deleteBrandFailure({ error }));
            })
          )
      )
    )
  );

  constructor() { }

}
