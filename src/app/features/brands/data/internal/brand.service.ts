import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";

import { Brand } from "../brand.model";
import { environment } from "../../../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class BrandService {
  private http = inject(HttpClient);

  private readonly baseUrl: string = environment.api + "/brands";

  createBrand(brand: Brand): Observable<Brand> {
    return this.http.post<Brand>(`${this.baseUrl}`, brand);
  }

  getBrands(): Observable<Brand[]> {
    return this.http.get<Brand[]>(`${this.baseUrl}`);
  }

  getBrandByID(id: string): Observable<Brand> {
    return this.http.get<Brand>(`${this.baseUrl}/${id}`);
  }

  updateBrand(id: string | number, changes: Partial<Brand>): Observable<Brand> {
    return this.http.put<Brand>(`${this.baseUrl}/${id}`, changes);
  }

  deleteBrand(id: string): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/${id}`);
  }
}
