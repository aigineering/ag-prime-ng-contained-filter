import {computed, ElementRef, signal} from '@angular/core';
import {Component, ViewChild} from '@angular/core';
import {FormsModule} from '@angular/forms';

import type {IFilterDisplayAngularComp,} from 'ag-grid-angular';
import type {FilterDisplayParams, IAfterGuiAttachedParams, DoesFilterPassParams} from 'ag-grid-community';
import {CsvNumberFilter} from '../csv-filter/csv-filter';


@Component({
  standalone: true,
  imports: [FormsModule, CsvNumberFilter],
  styles: [`.person-filter {
    padding: 12px;
    width: 200px;
  }

  .person-filter > div:first-child {
    font-weight: bold;
  }

  .person-filter > div:not(:last-child) {
    margin-bottom: 8px;
  }`],
  template: `
    <!--    <div class="person-filter hidden">-->
    <!--      <div>Custom Athlete Filter</div>-->
    <!--      <div>-->
    <!--        <input-->
    <!--          #eFilterText-->
    <!--          type="text"-->
    <!--          [(ngModel)]="filterText"-->
    <!--          (ngModelChange)="onInputChanged()"-->
    <!--          placeholder="Full name search..."-->
    <!--        />-->
    <!--      </div>-->
    <!--    </div>-->
    <app-csv-filter class="!p-1" [options]="filterOptions()"></app-csv-filter>

  `,
})
export class GirdFromListFilter implements IFilterDisplayAngularComp<any, any, string> {
  @ViewChild('eFilterText') eFilterText!: ElementRef;

  filterParams!: FilterDisplayParams<any, any, string>;
  filterText = '';

  agInit(params: FilterDisplayParams<any, any, string>): void {
    console.log("GirdFromListFilter agInit", params);
    this.filterParams = params;
    this.refresh(params);
    this.rebuildIndex();

  }

  filterPresentOptions = signal(new Set<number>([]));

  rebuildIndex() {
    const values = new Set<number>([]);

    this.filterParams.api.forEachNode((node) => {
      const value = this.filterParams.getValue(node);
      values.add(value);

    });
    console.log("GirdFromListFilter rebuildIndex", values);
    this.filterPresentOptions.set(values);
  }

  filterOptions = computed(() => Array.from(this.filterPresentOptions()))

  refresh(newParams: FilterDisplayParams<any, any, string, any>): boolean {
    const currentValue = this.filterText;
    const newValue = newParams.model ?? '';
    if (newValue !== currentValue) {
      this.filterText = newValue;
    }
    return true;
  }

  onNewRowsLoaded() {
    console.log("New Rows Loaded ");
    // this.options = values;
    this.rebuildIndex();

  }

  onInputChanged() {
    console.log("GirdFromListFilter agOnInputChanged", this.filterParams);
    this.filterParams.onModelChange(this.filterText == null || this.filterText === '' ? null : this.filterText);
  }

  afterGuiAttached(params?: IAfterGuiAttachedParams): void {
    console.log("GirdFromListFilter afterGuiAttached", params);
    if (!params?.suppressFocus && this.eFilterText) {
      // focus the input element for keyboard navigation
      this.eFilterText.nativeElement.focus();
    }
  }
}

export function doesFilterPass({
                                 model,
                                 node,
                                 handlerParams,
                               }: DoesFilterPassParams<any, any, string>): boolean {
  // make sure each word passes separately, ie search for firstname, lastname
  let passed = true;
  console.log("Does Filter Pass: ", {model, node, handlerParams});
  model
    .toLowerCase()
    .split(" ")
    .forEach((filterWord) => {
      const value = handlerParams.getValue(node);
      if (value.toString().toLowerCase().indexOf(filterWord) < 0) {
        passed = false;
      }
    });
  return passed;
}
