import {Component, inject, signal} from "@angular/core";

import {AgGridAngular} from "ag-grid-angular";
import type {
  ColDef,
  GridOptions,
  GridState,
  SideBarDef,
  StateUpdatedEvent
} from "ag-grid-community";
import {GridReadyEvent} from "ag-grid-community";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {HttpClient} from '@angular/common/http';
import {
  ContainedFilter,
} from './contained-filter';

ModuleRegistry.registerModules([AllCommunityModule]);


// Row Data Interface


@Component({
  standalone: true,
  imports: [AgGridAngular],
  selector: "my-grid",
  template: `
    <h2 class="text-2xl font-bold">Contained in custom filter</h2>
    <h3 class="text-lg">The "id" filter supports a space seperated list of ids to filter by. You can select & copy few of the ids and paste them in the filter. Compare to the date string filter.</h3>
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
      filter: ContainedFilter
    },
    {
      field: "date", filter: 'agSetColumnFilter', filterParams: {
        treeList: false
      }
    },

    {
      field: "mission",
    },
    {field: "company"},
    {field: "location"},
    {field: "price"},
    {field: "successful"},
    {field: "rocket"}

  ];


  onGridReady(_: GridReadyEvent) {
    this.http
      .get<any[]>('/data.json')
      .subscribe(data => this.rowData.set(data));
  }
}
