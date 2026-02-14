import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { Observable, firstValueFrom, of, throwError } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { Brand } from '../data/brand.model';
import { BrandService } from '../data/internal/brand.service';
import {
  addBrand, addBrandFailure, addBrandSuccess,
  deleteBrand, deleteBrandFailure, deleteBrandSuccess,
  loadBrand, loadBrandFailure, loadBrandSuccess,
  loadBrands, loadBrandsFailure, loadBrandsSuccess,
  updateBrand,
} from './brand.actions';
import { BrandEffects } from './brand.effects';

vi.mock('ngx-sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mockBrand: Brand = {
  id: '1',
  name: 'Nike',
  description: 'Athletic brand',
  dateCreated: '2024-01-01',
  dateUpdated: '2024-01-01',
};

describe('BrandEffects', () => {
  let actions$: Observable<Action>;
  let effects: BrandEffects;
  let brandService: { [key: string]: ReturnType<typeof vi.fn> };
  let router: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    brandService = {
      createBrand: vi.fn(),
      getBrands: vi.fn(),
      getBrandByID: vi.fn(),
      updateBrand: vi.fn(),
      deleteBrand: vi.fn(),
    };

    router = { navigate: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        BrandEffects,
        provideMockActions(() => actions$),
        { provide: BrandService, useValue: brandService },
        { provide: Router, useValue: router },
      ],
    });

    effects = TestBed.inject(BrandEffects);
  });

  describe('createBrand$', () => {
    it('should dispatch addBrandSuccess on success', async () => {
      brandService['createBrand'].mockReturnValue(of(mockBrand));
      actions$ = of(addBrand({ brand: mockBrand }));

      const action = await firstValueFrom(effects.createBrand$);

      expect(action).toEqual(addBrandSuccess({ brand: mockBrand }));
      expect(router.navigate).toHaveBeenCalledWith(['']);
    });

    it('should dispatch addBrandFailure on error', async () => {
      const error = new Error('Create failed');
      brandService['createBrand'].mockReturnValue(throwError(() => error));
      actions$ = of(addBrand({ brand: mockBrand }));

      const action = await firstValueFrom(effects.createBrand$);

      expect(action).toEqual(addBrandFailure({ error }));
    });
  });

  describe('loadBrands$', () => {
    it('should dispatch loadBrandsSuccess on success', async () => {
      brandService['getBrands'].mockReturnValue(of([mockBrand]));
      actions$ = of(loadBrands());

      const action = await firstValueFrom(effects.loadBrands$);

      expect(action).toEqual(loadBrandsSuccess({ brands: [mockBrand] }));
    });

    it('should dispatch loadBrandsFailure on error', async () => {
      const error = new Error('Load failed');
      brandService['getBrands'].mockReturnValue(throwError(() => error));
      actions$ = of(loadBrands());

      const action = await firstValueFrom(effects.loadBrands$);

      expect(action).toEqual(loadBrandsFailure({ error }));
    });
  });

  describe('loadBrand$', () => {
    it('should dispatch loadBrandSuccess on success', async () => {
      brandService['getBrandByID'].mockReturnValue(of(mockBrand));
      actions$ = of(loadBrand({ id: '1' }));

      const action = await firstValueFrom(effects.loadBrand$);

      expect(action).toEqual(loadBrandSuccess({ selectedBrand: mockBrand }));
    });

    it('should dispatch loadBrandFailure on error', async () => {
      const error = new Error('Load brand failed');
      brandService['getBrandByID'].mockReturnValue(throwError(() => error));
      actions$ = of(loadBrand({ id: '1' }));

      const action = await firstValueFrom(effects.loadBrand$);

      expect(action).toEqual(loadBrandFailure({ error }));
    });
  });

  describe('updateBrand$', () => {
    it('should call router.navigate on success (dispatch: false)', async () => {
      brandService['updateBrand'].mockReturnValue(of(mockBrand));
      actions$ = of(updateBrand({ brand: { id: '1', changes: { name: 'Updated' } } }));

      await firstValueFrom(effects.updateBrand$);

      expect(router.navigate).toHaveBeenCalledWith(['']);
    });
  });

  describe('deleteBrand$', () => {
    it('should dispatch deleteBrandSuccess on success', async () => {
      brandService['deleteBrand'].mockReturnValue(of('1'));
      actions$ = of(deleteBrand({ id: '1' }));

      const action = await firstValueFrom(effects.deleteBrand$);

      expect(action).toEqual(deleteBrandSuccess({ id: '1' }));
    });

    it('should dispatch deleteBrandFailure on error', async () => {
      const error = new Error('Delete failed');
      brandService['deleteBrand'].mockReturnValue(throwError(() => error));
      actions$ = of(deleteBrand({ id: '1' }));

      const action = await firstValueFrom(effects.deleteBrand$);

      expect(action).toEqual(deleteBrandFailure({ error }));
    });
  });
});
