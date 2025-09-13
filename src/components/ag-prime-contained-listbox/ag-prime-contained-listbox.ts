import {Component, computed, effect, inject, input, model, signal, untracked} from '@angular/core';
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
import {value} from '@primeuix/themes/dist/aura/knob';
import {
  binaryIndexOf,
  compareSortedNumberArrays,
  findIdInNumberArray,
  removeFromBinarySortedNumberArray
} from '../../utils/binary-seatch';

@Component({
  selector: 'app-ag-prime-contained-listbox-filter',
  imports: [ListboxModule, FormsModule, CheckboxModule, JsonPipe, KeyFilterModule, InputTextModule, TagModule, FluidModule, InputGroupModule, InputGroupAddonModule],
  template: `
    <div class="m-3 h-8 flex flex-col gap-1 ">
      <p-inputgroup class="h-8">
        <p-inputgroup-addon>
          <i class="pi pi-filter-fill"></i>
        </p-inputgroup-addon>

        <input pInputText type="text" [(ngModel)]="filterString"
               [pKeyFilter]="allowSpaceAndNum"

        />
        <p-inputgroup-addon>
          <div class="pi pi-times text-red-400" (click)="reset()"></div>
        </p-inputgroup-addon>
      </p-inputgroup>
    </div>
    <div class="flex flex-col gap-1 ">

      <p-listbox #listbox class="!bg-inherit !border-none !shadow-none"
                 [filterValue]="filterValue()"
                 [options]="mappedOptions()"
                 [(ngModel)]="selectedAvailableOptions"
                 (ngModelChange)="syncSelectedToFilterString($event)"
                 [multiple]="true"
                 [checkbox]="true"
                 optionLabel="label"
                 optionValue="value"
                 [showToggleAll]="false"
                 [virtualScroll]="false"
                 [virtualScrollItemSize]="20"
                 [filter]="false"
                 emptyFilterMessage="No results found for '{{ filterValue() }}'"
                 [filterBy]="'label'"
      >


      </p-listbox>

      @if (selectedUnavailableOptions().length > 0) {
        <div>
          @for (x of selectedUnavailableOptions(); track x) {
            <p-tag icon="pi pi-times" severity="danger" (click)="unSelectUnavailableOption(x)">{{ x }}</p-tag>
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
export class AgPrimeContainedListboxComponent extends ListboxModule {

  filterValue = signal('');
  options = input.required<number[]>();

  reset = () => {
    this.filterString.set('');
    this.selectedAvailableOptions.set([]);
  }
  mappedOptions = computed(() => this.options().map(x => ({
    label: x, value: x
  })));
  selectedAvailableOptions = model<number[]>([]);

  selectedUnavailableOptions = computed(() => {
    return [...this.filterModel()].filter(x => !this.optionsSet().has(x));
  });
  optionsSet = computed(() => new Set(this.options()));


  removeFromFilterIfExists = (filter: string, id: number) => {
    const optToRemove = id.toString()
    const pargs = filter.split(this.inputSeparator()).map(x => x.trim()).filter(x => x !== optToRemove);
    return pargs.join(this.inputSeparator())
  }
  removeFromFilter = (id: number) => {
    this.filterString.set(this.removeFromFilterIfExists(this.filterString(), id));
  };


  addToFilterString = (filter: string, id: number) => {
    const optToAdd = id.toString()
    const parts = filter.split(this.inputSeparator()).map(x => x.trim())
    console.log("addToFilterString", {filter, parts, optToAdd})
    const hasValue = parts.find(x => x === optToAdd);
    if (hasValue !== undefined) {
      return filter;
    }

    parts.push(optToAdd);
    return parts.join(this.inputSeparator())
  }
  addIdToFilter = (id: number) => {
    const current = this.filterString() + " " + id.toString();
    this.filterString.set(this.addToFilterString(this.filterString(), id));
  }
  unSelectUnavailableOption = (id: number) => {
    this.removeFromFilter(id);
  }

  syncSelectedToFilterString = (newSelected: number[]) => {
    const newSet = new Set(newSelected);
    const currentSet = new Set(this.filterModel().filter(x => this.optionsSet().has(x)));
    const unionSet = new Set([...newSet, ...currentSet]);
    const addedItems = [...unionSet].filter(x => !currentSet.has(x));
    const removedItems = [...currentSet].filter(x => !newSet.has(x));
    const stringAfterRemovals = removedItems.reduce((acc, id) => this.removeFromFilterIfExists(acc, id), this.filterString());
    const finalString = addedItems.reduce((acc, id) => this.addToFilterString(acc, id), stringAfterRemovals);
    this.filterString.set(finalString);
    console.log(" AgPrimeContainedListboxComponent syncSelectedToFilterString", {
      newSelected,
      currentSet,
      newSet,
      unionSet,
      addedItems,
      removedItems,
      stringAfterRemovals,
      finalString
    })
  }

  inputSeparator = input(' ');
  allowSpaceAndNum: RegExp = /^[\d\s]+$/;
  filterString = model<string>('');
  filterModel = computed(() => {
    const arr = this.filterString().split(this.inputSeparator()).map(x => parseInt(x.trim())).filter(x => !isNaN(x));
    const set = new Set(arr);
    return Array.from(set).sort((a, b) => a - b);
  });
  model = model<number[]>([]);


  constructor() {
    super();
    effect(() => {
      // component -> model
      const model = this.filterModel();
      this.model.set(model);
      console.log(' AgPrimeContainedListboxComponent filterModel effect', model);
    });
    effect(() => {
      // model -> component
      const newModel = this.model();
      if (compareSortedNumberArrays(newModel, this.filterModel())) {
        return;
      }
      const newString = newModel.join(this.inputSeparator());
      if (newString !== this.filterString()) {
        this.filterString.set(newString);
        console.log(' AgPrimeContainedListboxComponent model effect - noop', this.filterString());

      }
      console.log(' AgPrimeContainedListboxComponent model effect', newModel);
    });
    effect(() => {
        // filterModel -> selectedUnavailableOptions & selectedAvailableOptions
        const model = this.filterModel();
        const optionsSet = this.optionsSet();
        const available: number[] = [];
        const unavailable: number[] = [];
        for (const id of model) {
          if (optionsSet.has(id)) {
            available.push(id);
          } else {
            unavailable.push(id);
          }
        }

        this.selectedAvailableOptions.set(available);

      }
    );
  }
}
