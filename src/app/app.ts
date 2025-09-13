import {Component, signal} from '@angular/core';
import {MyGrid} from '../components/mygrid';
import {model} from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [MyGrid],
  template: `
    <div class="w-screen h-screen flex flex-col gap-1">
      <my-grid class="h-screen"></my-grid>
    </div>
  `,
  styles: [``],
})
export class App {
  model = model<number[]>([]);
}
