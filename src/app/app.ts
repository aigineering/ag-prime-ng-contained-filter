import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ButtonDemo} from '../components/mybutton/mybutton';
import {CsvNumberFilter} from '../components/csv-filter/csv-filter';
import {MyGrid} from '../components/mygrid/mygrid';
import {AgPrimeContainedListboxComponent} from '../components/ag-prime-contained-listbox/ag-prime-contained-listbox';
import {model} from '@angular/core';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonDemo, CsvNumberFilter, MyGrid, AgPrimeContainedListboxComponent, JsonPipe],
  template: `
    <div class="w-screen h-screen flex flex-col gap-1">
            <my-grid class="h-screen"></my-grid>
<!--      <app-ag-prime-contained-listbox-filter [options]="options()" [(model)]="model"/>-->
      {{ model() | json }}
    </div>
  `,
  styles: [``],
})
export class App {
  model = model<number[]>([]);
  options = signal([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010]);
  protected readonly title = signal('filter-v3');
}
