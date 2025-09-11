import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ButtonDemo} from '../components/mybutton/mybutton';
import {   CsvNumberFilter} from '../components/csv-filter/csv-filter';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ButtonDemo, CsvNumberFilter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('filter-v3');
}
