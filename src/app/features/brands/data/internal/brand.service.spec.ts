import { TestBed } from "@angular/core/testing";

import { BrandService } from "./brand.service";
import { describe, beforeEach, it, expect } from "vitest";

describe("BrandService", () => {
  let service: BrandService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BrandService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
