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

@Component({
  selector: 'app-csv-filter',
  imports: [ListboxModule, FormsModule, JsonPipe, InputTextModule, TagModule, FluidModule, InputGroupModule, InputGroupAddonModule],
  template: `

    <p-listbox #listbox
               [options]="optionsDisplay()"
               [(ngModel)]="selectedAvailableOptions"
               (onChange)="onSelectedAvailableOptionsChange($event)"
               [multiple]="true"
               [checkbox]="true"
               optionLabel="label"
               optionValue="value"
               [showToggleAll]="false"
               [virtualScroll]="true"
               [virtualScrollItemSize]="32"
               [filter]="true"
               [filterBy]="'label'"
    >
      <ng-template #filter let-context>
        <p-inputgroup>

          <input pInputText type="text" [(ngModel)]="filterValue"
                 (ngModelChange)="onFilterValueChange($event, listbox)"

          />
          <p-inputgroup-addon>
            <i class="pi pi-search"></i>
          </p-inputgroup-addon>
        </p-inputgroup>


      </ng-template>
    </p-listbox>

    <div id="">
      @for (x of filterNotFoundInOptions(); track x) {
        <p-tag icon="pi pi-times" severity="danger" (click)="removeIdFromUnavailable(x)">{{ x }}</p-tag>
      }
    </div>
    Available:  {{ selectedAvailableOptions() | json }} | Unavailable:
    {{ selectedUnavailableOptions() | json }}
  `,
  styles: ``
})
export class CsvNumberFilter {
  filterValue = model('');
  optionLabel = input('name');
  optionValue = input('id');
  optionsSet = computed(() => new Set(this.options()));

  removeIdFromUnavailable(id: number) {
    const newFilterArray = this.filterArray().filter(v => v !== id);
    this.filterValue.set(newFilterArray.sort((a, b) => a - b).join(this.inputSeparator()));
    this.applyFilterValueToModels();
  }

  optionsDisplay = computed(() => {
    const x = this.options().map(id => {
      return {
        label: id!,
        value: id!
      };
    });
    console.log("Options display:", x);
    return x;
  });

  parseFilterValue(filterValue: string) {
    return filterValue.split(this.inputSeparator()).map(v => parseInt(v, 10)).filter(v => !isNaN(v));
  }

  filterArray = computed(() => this.parseFilterValue(this.filterValue()));

  filterSelected = computed(() => {

    return this.filterArray().filter(x => this.optionsSet().has(x));
  });
  filterNotFoundInOptions = computed(() => {
    return this.filterArray().filter(x => !this.optionsSet().has(x));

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
    console.log("onSelectedAvailableOptionsChange:", newOptions.value, newFilterValueSet);

    this.filterValue.set(Array.from(newFilterValueSet).sort((a, b) => a - b).join(this.inputSeparator()));

  }

  applyFilterValueToModels() {
    this.selectedAvailableOptions.set(untracked(() => this.filterSelected()));
    this.selectedUnavailableOptions.set(untracked(() => this.filterNotFoundInOptions()));
  }

  onFilterValueChange(newValue: string, opts: any) {
    console.log(newValue, "opts:", opts);
    const lastPart = newValue.split(this.inputSeparator()).pop() ?? '';
    opts.filterValue = lastPart;
    this.applyFilterValueToModels();
  }

  #countriesService = inject(Countries);
  options = computed(() => {
    return this.#countriesService.countries().map(c => c.id!).sort((a, b) => a - b);
  })
  selectedAvailableOptions = model([] as number[])
  selectedUnavailableOptions = model([] as number[])
  inputSeparator = input(' ')

  constructor() {
    effect(() => {
      console.log("New filter value:", this.filterValue());
    });
    effect(() => {
      //filterArray
      console.log("New  filterArray:", this.filterArray());

    });
  }

  protected readonly Array = Array;
}
