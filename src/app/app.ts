import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ButtonDemo} from '../components/mybutton/mybutton';
import {CsvNumberFilter} from '../components/csv-filter/csv-filter';
import {MyGrid} from '../components/mygrid/mygrid';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonDemo, CsvNumberFilter, MyGrid],
  template: `
    <div class="w-screen h-screen flex flex-col gap-1">
      <my-grid class="h-[75vh]"></my-grid>
      <app-csv-filter [options]="[1,2,3,4,5,6,11,22,33,44,55,66]" class="w-[200px]"></app-csv-filter>

    </div>
  `,
  styles: [``],
})
export class App {
  protected readonly title = signal('filter-v3');
}
