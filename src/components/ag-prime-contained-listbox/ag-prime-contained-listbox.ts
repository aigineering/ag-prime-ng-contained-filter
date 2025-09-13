import {
  Component,
  computed,
  effect,
  type ElementRef,
  inject,
  input,
  model, OnInit,
  signal,
  untracked,
  ViewChild
} from '@angular/core';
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
import {ScrollerModule} from 'primeng/scroller';

@Component({
  selector: 'app-ag-prime-contained-listbox-filter',
  imports: [ListboxModule, FormsModule, CheckboxModule, JsonPipe, ScrollerModule, KeyFilterModule, InputTextModule, TagModule, FluidModule, InputGroupModule, InputGroupAddonModule],
  template: `
    <div class="h-8 flex flex-col gap-4 ">
      <p-inputgroup class="h-8">
        <p-inputgroup-addon>
          <i class="pi pi-filter-fill"></i>
        </p-inputgroup-addon>

        <input pInputText #eFilterText type="text" [(ngModel)]="filterString"
               [pKeyFilter]="allowSpaceAndNum"

        />
        <p-inputgroup-addon>
          <div class="pi pi-times text-red-400" (click)="reset()"></div>
        </p-inputgroup-addon>
      </p-inputgroup>
      <div>

      </div>

    </div>
    <div class="flex flex-col gap-1 m-1">
      <p-virtualscroller [items]="filteredOptions()" [itemSize]="24" [class]="optionsHeightClass()">
        <ng-template #item let-item let-options="options">
          <div class="flex items-center p-1" style="height: 24px;">
            <p-checkbox id="item-{{item}}" [ngModel]="stateForOption(item)"
                        (ngModelChange)="toggleOptionInSelected(item,$event)" [binary]="true"/>
            <label for="item-{{item}}" class="ml-2"> {{ item }} </label>

          </div>
        </ng-template>
      </p-virtualscroller>
    </div>

    @if (selectedUnavailableOptions().length > 0) {
      <div>
        @for (x of selectedUnavailableOptions(); track x) {
          <p-tag icon="pi pi-times" class="m-1 p-1" severity="danger" (click)="unSelectUnavailableOption(x)">{{ x }}
          </p-tag>
        }
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }


  `
})
export class AgPrimeContainedListboxComponent implements  OnInit {
  ngOnInit(): void {
    console.log(" AgPrimeContainedListboxComponent ngOnInit");
    // this.focusInput();
  }

  optionsHeightClass = input('h-[200px] max-h-[200px]');
  options = input.required<number[]>();
  filteredOptions = computed(() => {
      if (this.lastFilterPart() == '') return this.options();
      return this.options().filter(x => x.toString().includes(this.lastFilterPart()));
    }
  );

  @ViewChild('eFilterText') eFilterText!: ElementRef;
  focusInput = () => {
    console.error(" AgPrimeContainedListboxComponent focusInput");
    untracked(() => {
      setTimeout(() => {
        this.eFilterText?.nativeElement?.focus();
        this.eFilterText?.nativeElement?.select();
      }, 100);
    });
  }
  reset = () => {
    this.filterString.set('');
  }
  toggleOptionInSelected = (id: number, newState: boolean) => {
    if (newState) {
      this.addIdToFilter(id);
    } else {
      this.removeFromFilter(id);
    }
  };
  stateForOption = (id: number) => {
    if ((this.filterString() ?? '').trim().length == 0) {
      return true
    }
    return this.selectedAvailableOptionsSet().has(id);
  }

  mappedOptions = computed(() => this.options().map(x => ({
    label: x, value: x
  })));
  selectedAvailableOptionsSet = computed(() => {
    return new Set([...this.filterModel()].filter(x => this.optionsSet().has(x)));
  })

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
  lastFilterPart = computed(() => {
    if (this.filterString() === '') {
      return '';
    }
    const lastPart = this.filterString().split(this.inputSeparator()).pop() ?? '';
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

  addToFilterString = (filter: string, id: number) => {
    const optToAdd = id.toString()
    const parts = filter.split(this.inputSeparator()).map(x => x.trim())
    console.log("addToFilterString", {filter, parts, optToAdd})
    const hasValue = parts.find(x => x === optToAdd);
    if (hasValue !== undefined) {
      return filter;
    }
    // check if the last part is contained in optToAdd
    if (parts.length > 0) {
      const lastPart = parts[parts.length - 1];
      if (lastPart !== '') {
        if (lastPart === optToAdd) {
          return filter;
        }
        // is lastPart substring of optToAdd
        if (optToAdd.includes(lastPart)) {
          parts[parts.length - 1] = optToAdd;
          parts.push(lastPart);
          return parts.join(this.inputSeparator())
        }
      }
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
  model = model<number[] | null>(null);


  constructor() {
    effect(() => {
      // component -> model
      const model = this.filterModel();
      if (model.length === 0) {
        this.model.set(null);
        return;
      }
      this.model.set(model);
    });
    effect(() => {
      // model -> component
      const newModel = this.model() ?? [];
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


  }
}
