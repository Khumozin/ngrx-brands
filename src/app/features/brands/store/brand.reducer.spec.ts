import { describe, it, expect } from 'vitest';
import { Update } from '@ngrx/entity';

import { Brand } from '../data/brand.model';
import {
  addBrandSuccess, addBrandFailure,
  loadBrandsSuccess, loadBrandsFailure,
  loadBrandSuccess, loadBrandFailure,
  updateBrand,
  deleteBrandSuccess, deleteBrandFailure,
} from './brand.actions';
import { reducer, initialState, adapter } from './brand.reducer';

const mockBrand: Brand = {
  id: '1',
  name: 'Nike',
  description: 'Athletic brand',
  dateCreated: '2024-01-01',
  dateUpdated: '2024-01-01',
};

const mockBrand2: Brand = {
  id: '2',
  name: 'Adidas',
  description: 'Sports brand',
  dateCreated: '2024-01-02',
  dateUpdated: '2024-01-02',
};

describe('Brand Reducer', () => {
  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;
      const result = reducer(initialState, action);
      expect(result).toBe(initialState);
    });
  });

  describe('addBrandSuccess', () => {
    it('should add a brand to the collection', () => {
      const action = addBrandSuccess({ brand: mockBrand });
      const result = reducer(initialState, action);

      const all = adapter.getSelectors().selectAll(result);
      expect(all.length).toBe(1);
      expect(all[0]).toEqual(mockBrand);
    });
  });

  describe('addBrandFailure', () => {
    it('should set the error state', () => {
      const error = 'Add failed';
      const action = addBrandFailure({ error });
      const result = reducer(initialState, action);

      expect(result.error).toBe(error);
    });
  });

  describe('loadBrandsSuccess', () => {
    it('should replace all brands in the collection', () => {
      const stateWithBrand = reducer(initialState, addBrandSuccess({ brand: mockBrand }));
      const action = loadBrandsSuccess({ brands: [mockBrand2] });
      const result = reducer(stateWithBrand, action);

      const all = adapter.getSelectors().selectAll(result);
      expect(all.length).toBe(1);
      expect(all[0]).toEqual(mockBrand2);
    });

    it('should set all brands', () => {
      const action = loadBrandsSuccess({ brands: [mockBrand, mockBrand2] });
      const result = reducer(initialState, action);

      const all = adapter.getSelectors().selectAll(result);
      expect(all.length).toBe(2);
    });
  });

  describe('loadBrandsFailure', () => {
    it('should set the error state', () => {
      const error = 'Load failed';
      const action = loadBrandsFailure({ error });
      const result = reducer(initialState, action);

      expect(result.error).toBe(error);
    });
  });

  describe('loadBrandSuccess', () => {
    it('should set the selectedBrand', () => {
      const action = loadBrandSuccess({ selectedBrand: mockBrand });
      const result = reducer(initialState, action);

      expect(result.selectedBrand).toEqual(mockBrand);
    });
  });

  describe('loadBrandFailure', () => {
    it('should set the error state', () => {
      const error = 'Load brand failed';
      const action = loadBrandFailure({ error });
      const result = reducer(initialState, action);

      expect(result.error).toBe(error);
    });
  });

  describe('updateBrand', () => {
    it('should update an existing brand', () => {
      const stateWithBrand = reducer(initialState, addBrandSuccess({ brand: mockBrand }));

      const update: Update<Brand> = {
        id: '1',
        changes: { name: 'Nike Updated' },
      };
      const action = updateBrand({ brand: update });
      const result = reducer(stateWithBrand, action);

      const all = adapter.getSelectors().selectAll(result);
      expect(all[0].name).toBe('Nike Updated');
    });
  });

  describe('deleteBrandSuccess', () => {
    it('should remove a brand from the collection', () => {
      const stateWithBrand = reducer(initialState, addBrandSuccess({ brand: mockBrand }));
      const action = deleteBrandSuccess({ id: '1' });
      const result = reducer(stateWithBrand, action);

      const all = adapter.getSelectors().selectAll(result);
      expect(all.length).toBe(0);
    });
  });

  describe('deleteBrandFailure', () => {
    it('should set the error state', () => {
      const error = 'Delete failed';
      const action = deleteBrandFailure({ error });
      const result = reducer(initialState, action);

      expect(result.error).toBe(error);
    });
  });
});
