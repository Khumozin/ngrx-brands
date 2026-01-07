import { Component, OnInit, ViewChild, inject } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import {
  MatTable,
  MatColumnDef,
  MatHeaderCellDef,
  MatHeaderCell,
  MatCellDef,
  MatCell,
  MatHeaderRowDef,
  MatHeaderRow,
  MatRowDef,
  MatRow,
} from "@angular/material/table";
import { Router } from "@angular/router";
import { select, Store } from "@ngrx/store";
import { Observable } from "rxjs";

import { Brand } from "../../models/brand.model";
import { BrandService } from "../../services/brand.service";
import { deleteBrand, loadBrand, loadBrands } from "../../store/brand.actions";
import { BrandState } from "../../store/brand.reducer";
import { selectBrands } from "../../store/brand.selectors";
import { MatMenuTrigger, MatMenu, MatMenuItem } from "@angular/material/menu";
import { AsyncPipe } from "@angular/common";

@Component({
  selector: "app-brand-list",
  templateUrl: "./brand-list.component.html",
  styleUrls: ["./brand-list.component.scss"],
  imports: [
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCellDef,
    MatCell,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRowDef,
    MatRow,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem,
    AsyncPipe,
  ],
})
export class BrandListComponent implements OnInit {
  private brandService = inject(BrandService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private store = inject<Store<BrandState>>(Store);

  @ViewChild(MatTable) table: MatTable<any>;

  displayedColumns: string[] = [
    "Name",
    "Description",
    "DateCreated",
    "DateUpdated",
  ];
  dataSource$: Observable<Brand[]>;
  isLoading: boolean = false;
  selectedItem: string;

  ngOnInit(): void {
    this.store.dispatch(loadBrands());
    this.isLoading = true;
    this.loadBrands();
  }

  loadBrands() {
    this.dataSource$ = this.store.pipe(select(selectBrands));
  }

  onView() {
    this.router.navigate(["brand/get", this.selectedItem]);
  }

  onEdit() {
    this.router.navigate(["brand/edit", this.selectedItem]);
  }

  onDelete() {
    this.store.dispatch(deleteBrand({ id: this.selectedItem }));
    this.showSnackBar("Successfully deleted!");
  }

  showSnackBar(message: string) {
    this.snackBar.open(message, null, { duration: 5000 });
  }

  onSelectItem(id: string) {
    this.selectedItem = id;
    this.store.dispatch(loadBrand({ ID: id }));
  }
}
