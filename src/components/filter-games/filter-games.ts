// import {computed, ElementRef, Signal, signal} from '@angular/core';
// import {Component, ViewChild} from '@angular/core';
// import {FormsModule} from '@angular/forms';
//
// import type {IFilterDisplayAngularComp} from 'ag-grid-angular';
// import type {
//   ColumnFilter,
//   CreateFilterHandlerFunc,
//   DoesFilterPassParams,
//   FilterDisplayParams,
//   IAfterGuiAttachedParams
// } from 'ag-grid-community';
// import {doesFilterPass, GirdFromListFilter} from '../gird-from-list-filter/gird-from-list-filter';
//
// @Component({
//   standalone: true,
//   imports: [FormsModule],
//   template: `
//     <div class="person-filter">
//       <div>Custom Athlete Filter</div>
//       <div>
//         <input
//           #eFilterText
//           type="text"
//           [(ngModel)]="filterText"
//           (ngModelChange)="onInputChanged()"
//           placeholder="Full name search..."
//         />
//       </div>
//       <div>
//         This filter does partial word search on multiple words, eg "mich phel" still brings back Michael Phelps.
//       </div>
//     </div>
//   `,
// })
// export class GamesFilter implements IFilterDisplayAngularComp<any, any, string> {
//   @ViewChild('eFilterText') eFilterText!: ElementRef;
//
//   filterParams!: FilterDisplayParams<any, any, string>;
//   filterText = '';
//
//   agInit(params: FilterDisplayParams<any, any, string>): void {
//     this.filterParams = params;
//     this.refresh(params);
//   }
//
//   refresh(newParams: FilterDisplayParams<any, any, string, any>): boolean {
//     const currentValue = this.filterText;
//     const newValue = newParams.model ?? '';
//     if (newValue !== currentValue) {
//       this.filterText = newValue;
//     }
//     return true;
//   }
//
//   onInputChanged() {
//     this.filterParams.onModelChange(this.filterText == null || this.filterText === '' ? null : this.filterText);
//   }
//
//   afterGuiAttached(params?: IAfterGuiAttachedParams): void {
//     if (!params?.suppressFocus) {
//       // focus the input element for keyboard navigation
//       this.eFilterText!.nativeElement.focus();
//     }
//   }
// }
//
// type CONTEXT = "context";
// type FilterParams = "FilterParams";
// type RowDataType = unknown;
// type DataType = number;
// type FilterType = number;
//
//
// class GamesColumnFilter implements ColumnFilter<RowDataType, DataType, CONTEXT, FilterType, FilterParams> {
//   // filterValue = signal([] as T[]);
//   component = GamesFilter
//
//
//   constructor() {
//   }
//
//   handler: CreateFilterHandlerFunc<RowDataType, DataType, CONTEXT, FilterType[], FilterParams> = (p) => {
//     // const modelSet = signal(new Set<T>(p));x
//     const filterStringValue = signal('');
//     const filterValue = signal([] as FilterType[]);
//     const filterSet = computed(() => new Set(filterValue()));
//     const coldef = p.colDef;
//     p
//     return {
//       doesFilterPass: (params: DoesFilterPassParams<RowDataType, CONTEXT, FilterType[], FilterParams>) => {
//
//         const model = params.model;
//         const hasModel = model != null && model.length > 0;
//         if (!hasModel) {
//           return true;
//         }
//         const value = params.handlerParams.getValue(params.node, coldef);
//         if (value == null || isNaN(value)) {
//           return false;
//         }
//         const areArraysSame = (a: FilterType[], b: Set<FilterType>) => {
//           const setA = new Set(a);
//           if (setA.size !== b.size) return false;
//           for (const item of setA) {
//             if (!b.has(item)) return false;
//           }
//           return true;
//         }
//         console.log('GamesColumnFilter doesFilterPass', {
//           model,
//           value,
//           filterSet: filterSet(),
//           filterText: filterStringValue(),
//           matchees: areArraysSame(model, filterSet())
//         });
//         return model.indexOf(value) >= 0;
//       }
//     }
//   }
// }
//
// export function setupGamesFilter(): ColumnFilter {
//
//   const filterValue = signal('');
//   const separator = computed(() => ' ');
//   const filterValueSet: Signal<number[]> = computed(() => {
//     console.log('GamesColumnFilter')
//     return filterValue().split(separator()).map(x => parseInt(x.trim())).filter(x => !isNaN(x))
//   });
//   const optionsSet = signal(new Set<number>([]));
//
//   return {component: GamesFilter, handler: undefined}
// }
