import {Component, computed, inject, signal} from "@angular/core";

import {AgGridAngular} from "ag-grid-angular";
import type {
  ColDef,
  GridOptions,
  GridState,
  SelectableFilterParams,
  SideBarDef,
  StateUpdatedEvent
} from "ag-grid-community";
import {GridReadyEvent} from "ag-grid-community";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {HttpClient} from '@angular/common/http';
import {CsvNumberFilter} from '../csv-filter/csv-filter';
import {doesFilterPass, GirdFromListFilter, GridCsvFilter} from '../gird-from-list-filter/gird-from-list-filter';
import {doesFilterPassContains, PersonFilter} from '../person-component';
import {ContainedInNumberFilter, doesFilterPassContained} from '../grid/filters/contained-filter/contained-filter';

ModuleRegistry.registerModules([AllCommunityModule]);


// Row Data Interface


@Component({
  standalone: true,
  imports: [AgGridAngular],
  selector: "my-grid",
  template: `
    <div class="content flex flex-col h-full w-full">
      <ag-grid-angular
        class="w-full h-full"
        [rowData]="rowData()"
        [columnDefs]="colDefs"
        (gridReady)="onGridReady($event)"
        [gridOptions]="gridOptions"
        (stateUpdated)="stateUpdated($event)"
        [initialState]="gridStateFromStorage"
        [sideBar]="sideBar"
        [defaultColDef]="defaultColDef"


      />
    </div>
  `,
})
export class MyGrid {
  sideBar: SideBarDef | string | string[] | boolean | null = {
    toolPanels: [
      {
        id: "filters-new",
        labelDefault: "Filters",
        labelKey: "filters",
        iconKey: "filter",
        toolPanel: "agNewFiltersToolPanel",
        toolPanelParams: {
          buttons: ["reset"],
        },
      },
    ],
    defaultToolPanel: "filters-new",
  };
  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 100,
    // allow every column to be aggregated
    enableValue: true,
    // allow every column to be grouped
    enableRowGroup: true,
    // allow every column to be pivoted
    enablePivot: true,
    filter: true,

  };
  autoGroupColumnDef: ColDef = {
    minWidth: 200,
  };
  http = inject(HttpClient);
  // Row Data: The data to be displayed.

  gridOptions: GridOptions = {
    enableFilterHandlers: true,
    cellSelection: true
  }

  // get GridState from local storage
  gridStateFromStorage: GridState = localStorage.getItem("gridState") ? JSON.parse(localStorage.getItem("gridState")!) : {};
  stateUpdated = async (event: StateUpdatedEvent<unknown>) => {
    const gridState: GridState = event.state;
    console.log("Grid State Updated", {event, gridState});
    localStorage.setItem("gridState", JSON.stringify(gridState));

  }
  rowData = signal([] as any[]);
  // Column Definitions: Defines & controls grid columns.
  colDefs: ColDef[] = [
    // {field: "id", filter: GridCsvFilter},
    {
      field: "id",
      headerName: "id-v2",
      filter: {component: ContainedInNumberFilter, doesFilterPass: doesFilterPassContained}
    },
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
