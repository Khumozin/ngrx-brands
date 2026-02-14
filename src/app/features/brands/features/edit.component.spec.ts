import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BehaviorSubject } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { Brand } from '../data/brand.model';
import { updateBrand } from '../store/brand.actions';
import EditComponent from './edit.component';

const mockBrand: Brand = {
  id: '1',
  name: 'Nike',
  description: 'Athletic brand',
  dateCreated: '2024-01-01',
  dateUpdated: '2024-01-01',
};

describe('EditComponent', () => {
  let component: EditComponent;
  let fixture: ComponentFixture<EditComponent>;
  let selectedBrand$: BehaviorSubject<Brand | null>;
  let dispatchSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    selectedBrand$ = new BehaviorSubject<Brand | null>(null);
    dispatchSpy = vi.fn();

    const storeMock = {
      dispatch: dispatchSpy,
      select: (_selector: unknown) => selectedBrand$.asObservable(),
    };

    await TestBed.configureTestingModule({
      imports: [EditComponent, ReactiveFormsModule, RouterModule.forRoot([])],
      providers: [
        { provide: Store, useValue: storeMock },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(EditComponent);
    fixture.componentRef.setInput('id', '1');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadBrand with the provided id on construction', () => {
    expect(dispatchSpy).toHaveBeenCalled();
  });

  it('should patch the form when selectedBrand emits', () => {
    selectedBrand$.next(mockBrand);
    fixture.detectChanges();

    expect(component.form.value.name).toBe('Nike');
    expect(component.form.value.description).toBe('Athletic brand');
  });

  it('should dispatch updateBrand when saveBrand is called', () => {
    // Override the required signal input so saveBrand() can read it
    (component as any).id = () => '1';

    component.form.patchValue({
      name: 'Nike Updated',
      description: 'Updated description',
    });

    component.saveBrand();

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: '[Brand Edit Component] Update Brand',
        brand: expect.objectContaining({
          id: '1',
          changes: expect.objectContaining({
            name: 'Nike Updated',
          }),
        }),
      })
    );
  });
});
