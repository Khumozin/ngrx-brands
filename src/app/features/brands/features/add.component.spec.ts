import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { describe, it, expect, beforeEach } from 'vitest';

import { addBrand } from '../store/brand.actions';
import { initialState } from '../store/brand.reducer';
import AddComponent from './add.component';

describe('AddComponent', () => {
  let component: AddComponent;
  let fixture: ComponentFixture<AddComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddComponent, ReactiveFormsModule, RouterModule.forRoot([])],
      providers: [
        provideMockStore({ initialState }),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(AddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have an empty form on init', () => {
    expect(component.form.value.name).toBe('');
    expect(component.form.value.description).toBe('');
  });

  it('should dispatch addBrand with form values when saveBrand is called', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    component.form.patchValue({
      name: 'Nike',
      description: 'Athletic brand',
    });

    component.saveBrand();

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: '[Brand Add Component] Add Brand',
        brand: expect.objectContaining({
          name: 'Nike',
          description: 'Athletic brand',
        }),
      })
    );
  });

  it('should include dateCreated and dateUpdated in dispatched brand', () => {
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    component.form.patchValue({ name: 'Puma' });
    component.saveBrand();

    const dispatchedAction = dispatchSpy.mock.calls[0][0] as ReturnType<typeof addBrand>;
    expect(dispatchedAction.brand.dateCreated).toBeTruthy();
    expect(dispatchedAction.brand.dateUpdated).toBeTruthy();
  });
});
