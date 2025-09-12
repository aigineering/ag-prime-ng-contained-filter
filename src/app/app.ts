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
      <!--      <my-grid></my-grid>-->
      <app-csv-filter [options]="[1,2,3]" class="w-[200px]"></app-csv-filter>

    </div>
  `,
  styles: [``],
})
export class App {
  protected readonly title = signal('filter-v3');
}
