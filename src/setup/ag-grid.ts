import {ModuleRegistry} from 'ag-grid-community';
import {AllEnterpriseModule,} from 'ag-grid-enterprise';


export class AgGrid {

  static registerModules() {
    ModuleRegistry.registerModules([AllEnterpriseModule]);
  }
}
