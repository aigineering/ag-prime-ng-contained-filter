import {Component, computed, inject, signal} from "@angular/core";

import {AgGridAngular} from "ag-grid-angular";
import type {ColDef, GridOptions} from "ag-grid-community";
import {GridReadyEvent} from "ag-grid-community";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {HttpClient} from '@angular/common/http';
import {CsvNumberFilter} from '../csv-filter/csv-filter';
import {doesFilterPass, GirdFromListFilter} from '../gird-from-list-filter/gird-from-list-filter';
import {doesFilterPassContains, PersonFilter} from '../person-component';

ModuleRegistry.registerModules([AllCommunityModule]);


// Row Data Interface


@Component({
  standalone: true,
  imports: [AgGridAngular, CsvNumberFilter],
  selector: "my-grid",
  template: `
    <div class="content flex flex-col h-full w-full">
      <!--      <div class=" mb-2 w-[20vw]">-->
      <!--        <app-csv-filter class="" [options]="optionsForFilter()"></app-csv-filter>-->
      <!--      </div>-->
      <ag-grid-angular
        class="w-full h-full"
        [rowData]="rowData()"
        [columnDefs]="colDefs"
        (gridReady)="onGridReady($event)"
        [gridOptions]="gridOptions"

      />
    </div>
  `,
})
export class MyGrid {

  http = inject(HttpClient);
  // Row Data: The data to be displayed.

  gridOptions: GridOptions = {
    enableFilterHandlers: true,
    cellSelection: true
  }
  rowData = signal([] as any[]);
  // Column Definitions: Defines & controls grid columns.
  colDefs: ColDef[] = [
    {field: "id", filter: {component: GirdFromListFilter, doesFilterPass: doesFilterPass}},
    {
      field: "date", filter: 'agSetColumnFilter', filterParams: {
        treeList: false
      }
    },

    {
      field: "mission",
    },
    {field: "company", filter: {component: PersonFilter, doesFilterPass: doesFilterPassContains},},
    {field: "location"},
    {field: "price"},
    {field: "successful"},
    {field: "rocket"}

  ];


  onGridReady(params: GridReadyEvent) {
    this.http
      .get<any[]>('/data.json')
      .subscribe(data => this.rowData.set(data));
  }
}
