import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { MemoizedSelector } from '@ngrx/store';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { describe, it, expect, beforeEach } from 'vitest';

import { Brand } from '../data/brand.model';
import { deleteBrand, loadBrands } from '../store/brand.actions';
import { BrandState, initialState } from '../store/brand.reducer';
import { selectBrands } from '../store/brand.selectors';
import ListComponent from './list.component';

const mockBrands: Brand[] = [
  {
    id: '1',
    name: 'Nike',
    description: 'Athletic brand',
    dateCreated: '2024-01-01',
    dateUpdated: '2024-01-01',
  },
  {
    id: '2',
    name: 'Adidas',
    description: 'Sports brand',
    dateCreated: '2024-01-02',
    dateUpdated: '2024-01-02',
  },
];

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  let store: MockStore<BrandState>;
  let mockSelectBrands: MemoizedSelector<BrandState, Brand[]>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListComponent, RouterModule.forRoot([])],
      providers: [
        provideMockStore({ initialState }),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    mockSelectBrands = store.overrideSelector(selectBrands, []);

    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadBrands on construction', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    TestBed.createComponent(ListComponent);

    expect(dispatchSpy).toHaveBeenCalledWith(loadBrands());
  });

  it('should dispatch deleteBrand when deleteBrand is called', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    component.deleteBrand('1');

    expect(dispatchSpy).toHaveBeenCalledWith(deleteBrand({ id: '1' }));
  });

  it('should expose brands from the store', () => {
    mockSelectBrands.setResult(mockBrands);
    store.refreshState();
    fixture.detectChanges();

    expect(component.brands()).toEqual(mockBrands);
  });
});
