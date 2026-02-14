import { describe, it, expect } from 'vitest';

import { Brand } from '../data/brand.model';
import { adapter, BrandState, initialState } from './brand.reducer';
import { selectBrands, selectedBrand } from './brand.selectors';

const mockBrand: Brand = {
  id: '1',
  name: 'Nike',
  description: 'Athletic brand',
  dateCreated: '2024-01-01',
  dateUpdated: '2024-01-01',
};

const stateWithBrands: BrandState = adapter.setAll([mockBrand], initialState);

describe('Brand Selectors', () => {
  describe('selectBrands', () => {
    it('should return an empty array for the initial state', () => {
      const result = selectBrands.projector(initialState);
      expect(result).toEqual([]);
    });

    it('should return all brands from state', () => {
      const result = selectBrands.projector(stateWithBrands);
      expect(result).toEqual([mockBrand]);
    });
  });

  describe('selectedBrand', () => {
    it('should return null for the initial state', () => {
      const result = selectedBrand.projector(initialState);
      expect(result).toBeNull();
    });

    it('should return the selected brand when set', () => {
      const stateWithSelected: BrandState = { ...initialState, selectedBrand: mockBrand };
      const result = selectedBrand.projector(stateWithSelected);
      expect(result).toEqual(mockBrand);
    });
  });
});
