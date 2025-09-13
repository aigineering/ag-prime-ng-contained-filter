import {computed, ElementRef, model, signal} from '@angular/core';
import {Component, ViewChild} from '@angular/core';
import {FormsModule} from '@angular/forms';

import {CsvNumberFilter} from '../csv-filter/csv-filter';
import type {IFilterDisplayAngularComp} from 'ag-grid-angular';
import type {ColumnFilter, DoesFilterPassParams, FilterDisplayParams, IAfterGuiAttachedParams} from 'ag-grid-community';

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
    <app-csv-filter class="!p-1" [options]="filterOptions()" [(filterValue)]="filterText"
                    (filterValueChange)="onInputChanged($event)"></app-csv-filter>

  `,
})
export class GirdFromListFilter implements IFilterDisplayAngularComp<any, any, string> {
  @ViewChild('eFilterText') eFilterText!: ElementRef;

  filterParams!: FilterDisplayParams<any, any, string>;
  filterText = model('');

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
    const currentValue = this.filterText();
    const newValue = newParams.model ?? '';
    if (newValue !== currentValue) {
      this.filterText.set(newValue);
    }
    return true;
  }

  onNewRowsLoaded() {
    console.log("New Rows Loaded ");
    // this.options = values;
    this.rebuildIndex();

  }

  onInputChanged = (newValue: string) => {
    console.log("GirdFromListFilter agOnInputChanged", newValue);
    // this.filterText.set(newValue);
    this.filterParams.onModelChange(this.filterText());
  }

  afterGuiAttached(params?: IAfterGuiAttachedParams): void {
    console.log("GirdFromListFilter afterGuiAttached", params);
    if (!params?.suppressFocus && this.eFilterText) {
      // focus the input element for keyboard navigation
      this.eFilterText.nativeElement.focus();
    }
  }
}

const capitlizePipe = (value: string) => (!value || value.length == 0) ? '' : value.charAt(0).toUpperCase() + value.slice(1);

export const GridCsvFilter: ColumnFilter = {
  component: GirdFromListFilter,
  handler: (params) => ({
    doesFilterPass: (params) => {
      return doesFilterPass(params);
    },

    getModelAsString: (model) => {
      const itemsName = capitlizePipe(`${params.colDef.field ?? params.colDef.field ?? ''}`)

      const parts = model == null || model === '' ? [] : model.split(' ').map((x: string) => parseInt(x)).filter((x: number) => !isNaN(x));
      if (parts.length === 0) {
        return `Any  ${params.colDef.field ?? params.colDef.field ?? ''}`;
      }
      if (parts.length < 3) {
        return parts.join(', ');
      }
      return model.split(' ').length + ' provided';
    }

  }),
}


export function doesFilterPass({
                                 model,
                                 node,
                                 handlerParams,
                               }: DoesFilterPassParams<any, any, string>): boolean {
  // make sure each word passes separately, ie search for firstname, lastname
  let passed = true;
  const value = handlerParams.getValue(node) as number;
  if (model == null || model === '') {
    return true;
  }
  // convert "123 345" to [123, 345]
  const modelParts = model.split(' ').map(x => parseInt(x)).filter(x => !isNaN(x));
  if (modelParts.length === 0) {
    return true;
  }
  return modelParts.indexOf(value) >= 0;
}
