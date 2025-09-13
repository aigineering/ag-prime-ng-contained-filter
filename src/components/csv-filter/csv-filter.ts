import {Component, computed, effect, inject, input, model, untracked} from '@angular/core';
import {Countries} from '../../services/countries';
import {ListboxChangeEvent, ListboxModule} from 'primeng/listbox';
import {FormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common';
import {InputTextModule} from 'primeng/inputtext';
import {TagModule} from 'primeng/tag';
import {FluidModule} from 'primeng/fluid';
import {InputGroupModule} from 'primeng/inputgroup';
import {InputGroupAddonModule} from 'primeng/inputgroupaddon';
import {KeyFilterModule} from 'primeng/keyfilter';
import {CheckboxModule} from 'primeng/checkbox';

@Component({
  selector: 'app-csv-filter',
  imports: [ListboxModule, FormsModule, CheckboxModule, JsonPipe, KeyFilterModule, InputTextModule, TagModule, FluidModule, InputGroupModule, InputGroupAddonModule],
  template: `
    <div class="m-3 h-8 flex flex-col gap-1 ">
      <p-inputgroup class="h-8">
        <p-inputgroup-addon>
          <i class="pi pi-filter-fill"></i>
        </p-inputgroup-addon>

        <input pInputText type="text" [(ngModel)]="filterValue"
               (ngModelChange)="onFilterValueChange($event, listbox)"
               [pKeyFilter]="allowSpaceAndNum"

        />
        <p-inputgroup-addon>
          <div class="pi pi-times text-red-400" (click)="reset()"></div>
        </p-inputgroup-addon>
      </p-inputgroup>
    </div>
    <div class="flex flex-col gap-1 ">

      <p-listbox #listbox class="!bg-inherit !border-none !shadow-none"
                 [filterValue]="listFilterValue()"
                 [options]="optionsDisplay()"
                 [(ngModel)]="selectedAvailableOptions"
                 (onChange)="onSelectedAvailableOptionsChange($event)"
                 [multiple]="true"
                 [checkbox]="true"
                 optionLabel="label"
                 optionValue="value"
                 [showToggleAll]="false"
                 [virtualScroll]="false"
                 [virtualScrollItemSize]="20"
                 [filter]="false"
                 emptyFilterMessage="No results found for '{{ listFilterValue() }}'"
                 [filterBy]="'label'"
      >


      </p-listbox>

      @if (filterNotFoundInOptions().length > 0) {
        <div>
          @for (x of filterNotFoundInOptions(); track x) {
            <p-tag icon="pi pi-times" severity="danger" (click)="removeIdFromUnavailable(x)">{{ x }}</p-tag>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    /*  As of version 20 primeng doesn't provide a better way to do this.*/
    :host ::ng-deep .csv-filter .p-listbox-option {
      padding: 0.1rem 0.75rem;
    }

  `
})
export class CsvNumberFilter {
  filterValue = model('');
  optionLabel = input('name');
  optionValue = input('id');
  optionsSet = computed(() => new Set(this.options()));
  checked1 = model(false);
  allowSpaceAndNum: RegExp = /^[\d\s]+$/;

  removeIdFromUnavailable(id: number) {
    const newFilterArray = this.filterArray().filter(v => v !== id);
    this.filterValue.set(newFilterArray.sort((a, b) => a - b).join(this.inputSeparator()));
    this.applyFilterValueToModels();
  }

  optionsDisplay = computed(() =>
    this.options().map(id => {
      return {
        label: id!,
        value: id!
      };
    }));

  parseFilterValue(filterValue: string) {
    return filterValue.split(this.inputSeparator()).map(v => parseInt(v, 10)).filter(v => !isNaN(v));
  }

  filterArray = computed(() => this.parseFilterValue(this.filterValue()));

  filterSelected = computed(() => {

    return this.filterArray().filter(x => this.optionsSet().has(x));
  });
  filterNotFoundInOptions = computed(() => {
    return this.filterArray().filter(x => !this.optionsSet().has(x)).sort((a, b) => a - b);

  });


  onSelectedAvailableOptionsChange(newOptions: ListboxChangeEvent) {

    const allRelevantOptions = [...newOptions.value, ...this.filterSelected()];

    const selectedSet = new Set(newOptions.value);
    const newFilterValueSet = new Set(this.filterArray());
    for (const option of allRelevantOptions) {
      const isSelected = selectedSet.has(option);
      const isInFilter = newFilterValueSet.has(option);
      if (isSelected && !isInFilter) {
        newFilterValueSet.add(option);
      } else if (!isSelected && isInFilter) {
        newFilterValueSet.delete(option);
      }


    }

    this.filterValue.set(Array.from(newFilterValueSet).sort((a, b) => a - b).join(this.inputSeparator()));

  }

  reset() {
    this.filterValue.set('')
    this.applyFilterValueToModels();
  }
  applyFilterValueToModels() {
    this.selectedAvailableOptions.set(untracked(() => this.filterSelected()));
    this.selectedUnavailableOptions.set(untracked(() => this.filterNotFoundInOptions()));
  }

  listFilterValue = computed(() => {
    if (this.filterValue() === '') {
      return '';
    }
    const lastPart = this.filterValue().split(this.inputSeparator()).pop() ?? '';
    if (lastPart === '') {
      return '';
    }
    const num = parseInt(lastPart, 10);
    if (isNaN(num)) {
      return '';
    }
    if (this.optionsSet().has(num)) {
      return ''
    }
    return lastPart;
  });

  onFilterValueChange(newValue: string | number, opts: any) {
    this.applyFilterValueToModels();
  }

  #countriesService = inject(Countries);
  options = input.required<number[]>();
  selectedAvailableOptions = model([] as number[])
  selectedUnavailableOptions = model([] as number[])
  inputSeparator = input(' ')


  protected readonly Array = Array;
}
