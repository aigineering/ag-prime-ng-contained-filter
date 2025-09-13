import {Component, computed, input, model, signal} from '@angular/core';
import type {IFilterDisplayAngularComp} from 'ag-grid-angular';
import {
  type ColumnFilter,
  type DoesFilterPassParams,
  FilterDisplayParams,
  IAfterGuiAttachedParams
} from 'ag-grid-community';
import {isInNumberArray, sortNumberArray} from '../../../../utils/binary-seatch'
import {FormsModule} from '@angular/forms';
import {AgPrimeContainedListboxComponent} from '../../../ag-prime-contained-listbox/ag-prime-contained-listbox';
import {doesFilterPass, GirdFromListFilter} from '../../../gird-from-list-filter/gird-from-list-filter';

@Component({
  selector: 'app-contained-filter',
  imports: [FormsModule, AgPrimeContainedListboxComponent],
  template: `
    <div class="flex flex-col gap-2 p-2 w-64">
      <div class="font-bold">Contained In Filter</div>
      <app-ag-prime-contained-listbox-filter [options]="options()" [(model)]="currentModel"
                                             (modelChange)="exportModel()"

      ></app-ag-prime-contained-listbox-filter>

      <div> found: {{ foundInOptions().length }}</div>
      <div> missing: {{ missingInOptions().length }}</div>
    </div>
  `,
  styles: ``
})
export class ContainedInNumberFilter implements IFilterDisplayAngularComp<unknown, unknown, number[], unknown> {
  afterGuiAttached(params?: IAfterGuiAttachedParams): void {
    console.log('ContainedInNumberFilter: afterGuiAttached');

  }

  afterGuiDetached(): void {
    console.log('ContainedInNumberFilter: afterGuiDetached');

  }

  params = signal<FilterDisplayParams<unknown, unknown, number[], unknown> | undefined>(undefined);

  currentModel = signal<number[]>([]);


  exportModel = () => {
    const newModel = this.currentModel();
    this.params()?.onModelChange(newModel)
    this.calculateOptions()
  }
  optionSet = signal<Set<number>>(new Set<number>([]));
  options = computed(() => [...this.optionSet()]);
  calculateOptions = () => {


    const values = new Set<number>([]);
    const fitterParams = this.params();
    if (!fitterParams) return;

    fitterParams.api.forEachNode((node) => {
      const value = fitterParams.getValue(node);
      values.add(value);

    });
    console.log("GirdFromListFilter rebuildIndex", values);
    this.optionSet.set(values);
  }

  #seperator = ' ';
  autoApply = input<boolean>(true);

  agInit(params: FilterDisplayParams<unknown, unknown, number[], unknown>): void {
    console.log('ContainedInNumberFilter: init');
    this.refresh(params);
  }

  onAnyFilterChanged(): void {
    console.log('ContainedInNumberFilter: onAnyFilterChanged');
  }

  onNewRowsLoaded(): void {
    console.log('ContainedInNumberFilter: onNewRowsLoaded');
    this.calculateOptions();

  }

  foundInOptions = computed(() => {
    const options = this.optionSet();
    const model = this.currentModel();
    return model.filter(m => options.has(m));
  })
  missingInOptions = computed(() => {
    const options = this.optionSet();
    const model = this.currentModel();
    return model.filter(m => !options.has(m));

  })


  refresh(newParams: FilterDisplayParams<unknown, unknown, number[], unknown>): boolean {
    console.log('ContainedInNumberFilter: refresh', newParams);

    this.params.set(newParams);
    if (newParams.model !== this.currentModel()) {
      console.log('ContainedInNumberFilter: refresh, setting model', {
        to: newParams.model,
        was: this.currentModel(),
      });
      this.currentModel.set(newParams.model ?? []);
    }
    this.calculateOptions();
    return true;
  }

  applyFilterString = (newValue: string) => {

    const parts: number[] = newValue.split(this.#seperator).map(v => v.trim()).filter(v => v !== '').map(s => Number(s)).filter(n => !isNaN(n));
    console.log('applyFilterString', {newValue, parts});
    this.currentModel.set(parts);
    if (this.autoApply()) {
      this.exportModel();
    }
  }

}

export function doesFilterPassContained({
                                          model,
                                          node,
                                          handlerParams,
                                        }: DoesFilterPassParams<any, any, number[]>): boolean {
  if (model == null || model.length === 0) {
    return true;
  }
  const nodeValue = handlerParams.getValue(node) as number;
  if (isNaN(nodeValue)) {
    return false;
  }
  return isInNumberArray(model, nodeValue);
}


const capitlizePipe = (value: string) => (!value || value.length == 0) ? '' : value.charAt(0).toUpperCase() + value.slice(1);

export const ContainedFilter: ColumnFilter<unknown, number, unknown, number[], unknown> = {
  component: ContainedInNumberFilter,
  handler: (params) => ({
    doesFilterPass: doesFilterPassContained,


    getModelAsString: (model) => {
      const itemsName = capitlizePipe(`${params.colDef.field ?? params.colDef.field ?? ''}`)

      const parts = model || [];
      if (parts.length === 0) {
        return `Any  ${params.colDef.field ?? params.colDef.field ?? ''}`;
      }
      if (parts.length < 3) {
        return parts.join(', ');
      }
      return parts.length + ' provided';
    }

  }),
}
