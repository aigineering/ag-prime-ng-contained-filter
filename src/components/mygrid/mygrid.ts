import {Component, computed, inject, signal} from "@angular/core";

import {AgGridAngular} from "ag-grid-angular";
import type {ColDef} from "ag-grid-community";
import {GridReadyEvent} from "ag-grid-community";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {HttpClient} from '@angular/common/http';
import {CsvNumberFilter} from '../csv-filter/csv-filter';
import {doesFilterPass, GirdFromListFilter} from '../gird-from-list-filter/gird-from-list-filter';

ModuleRegistry.registerModules([AllCommunityModule]);


// Row Data Interface


@Component({
  standalone: true,
  imports: [AgGridAngular, CsvNumberFilter],
  selector: "my-grid",
  template: `
    <div class="content flex flex-col h-full w-full">
      <div class=" mb-2 h-[30vh] w-[20vw]">
        <app-csv-filter class="" [options]="optionsForFilter()"></app-csv-filter>
      </div>
      <!-- The AG Grid component, with Dimensions, CSS Theme, Row Data, and Column Definition -->
<!--      <ag-grid-angular-->
<!--        class="w-full h-[70vh]"-->
<!--        [rowData]="rowData()"-->
<!--        [columnDefs]="colDefs"-->
<!--        (gridReady)="onGridReady($event)"-->

<!--      />-->
    </div>
  `,
})
export class MyGrid {

  http = inject(HttpClient);
  // Row Data: The data to be displayed.

  optionsForFilter = computed(() => this.rowData().map(x => x['id'] as number));
  rowData = signal([] as any[]);
  // Column Definitions: Defines & controls grid columns.
  colDefs: ColDef[] = [
    {field: "id", filter: 'agSetColumnFilter'},
    {
      field: "mission", filter: {component: GirdFromListFilter, doesFilterPass: doesFilterPass},
    },
    {field: "company"},
    {field: "location"},
    {field: "date"},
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
