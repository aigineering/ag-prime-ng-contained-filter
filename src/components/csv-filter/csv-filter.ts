import {Component, computed, effect, inject, input, model, untracked} from '@angular/core';
import {Countries} from '../../services/countries';
import {ListboxChangeEvent, ListboxModule} from 'primeng/listbox';
import {FormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common';
import {InputTextModule} from 'primeng/inputtext';

@Component({
  selector: 'app-csv-filter',
  imports: [ListboxModule, FormsModule, JsonPipe, InputTextModule],
  template: `
    <input pInputText type="text" [(ngModel)]="filterValue" (ngModelChange)="onFilterValueChange($event)"/>
    <p-listbox
      [options]="options()"
      [(ngModel)]="selectedAvailableOptions"
      (onChange)="onSelectedAvailableOptionsChange($event)"
      [multiple]="true"
      [optionValue]="optionValue()"
      [checkbox]="true"
      [optionLabel]="optionLabel()">
    </p-listbox>
    Available:  {{ selectedAvailableOptions() | json }} | Unavailable:
    {{ selectedUnavailableOptions() | json }}
  `,
  styles: ``
})
export class CsvNumberFilter {
  filterValue = model('');
  optionLabel = input('name');
  optionValue = input('id');
  optionsSet = computed(() => new Set(this.options()?.map(c => c.id!) ?? []));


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

  onFilterValueChange(newValue: string) {
    this.selectedAvailableOptions.set(untracked(() => this.filterSelected()));
    this.selectedUnavailableOptions.set(untracked(() => this.filterNotFoundInOptions()));
  }

  #countriesService = inject(Countries);
  options = this.#countriesService.countries;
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
}
