import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ButtonDemo} from '../components/mybutton/mybutton';
import {CsvNumberFilter} from '../components/csv-filter/csv-filter';
import {MyGrid} from '../components/mygrid/mygrid';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonDemo, CsvNumberFilter, MyGrid],
  template: `
    <div class="w-full h-full flex flex-col gap-1">
      <app-csv-filter></app-csv-filter>
      <my-grid></my-grid>
    </div>
  `,
  styles: [``],
})
export class App {
  protected readonly title = signal('filter-v3');
}
