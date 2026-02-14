import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { describe, beforeEach, afterEach, it, expect } from "vitest";

import { BrandService } from "./brand.service";
import { Brand } from "../brand.model";

const mockBrand: Brand = {
  id: "1",
  name: "Test Brand",
  description: "Test description",
  dateCreated: "2024-01-01",
  dateUpdated: "2024-01-01",
};

const BASE_URL = "http://localhost:3000/brands";

describe("BrandService", () => {
  let service: BrandService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(BrandService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  describe("getBrands()", () => {
    it("should make a GET request and return all brands", () => {
      const mockBrands = [mockBrand, { ...mockBrand, id: "2", name: "Brand 2" }];

      service.getBrands().subscribe((brands) => {
        expect(brands).toEqual(mockBrands);
      });

      const req = httpMock.expectOne(BASE_URL);
      expect(req.request.method).toBe("GET");
      req.flush(mockBrands);
    });
  });

  describe("getBrandByID()", () => {
    it("should make a GET request to the correct URL and return the brand", () => {
      service.getBrandByID("1").subscribe((brand) => {
        expect(brand).toEqual(mockBrand);
      });

      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe("GET");
      req.flush(mockBrand);
    });
  });

  describe("createBrand()", () => {
    it("should make a POST request with the brand body and return the created brand", () => {
      service.createBrand(mockBrand).subscribe((brand) => {
        expect(brand).toEqual(mockBrand);
      });

      const req = httpMock.expectOne(BASE_URL);
      expect(req.request.method).toBe("POST");
      expect(req.request.body).toEqual(mockBrand);
      req.flush(mockBrand);
    });
  });

  describe("updateBrand()", () => {
    it("should make a PUT request with the changes body and return the updated brand", () => {
      const changes: Partial<Brand> = { name: "Updated Brand" };
      const updatedBrand = { ...mockBrand, ...changes };

      service.updateBrand("1", changes).subscribe((brand) => {
        expect(brand).toEqual(updatedBrand);
      });

      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe("PUT");
      expect(req.request.body).toEqual(changes);
      req.flush(updatedBrand);
    });
  });

  describe("deleteBrand()", () => {
    it("should make a DELETE request to the correct URL", () => {
      service.deleteBrand("1").subscribe((response) => {
        expect(response).toBeNull();
      });

      const req = httpMock.expectOne(`${BASE_URL}/1`);
      expect(req.request.method).toBe("DELETE");
      req.flush(null);
    });
  });
});
