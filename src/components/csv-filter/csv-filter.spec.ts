import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CsvFilter } from './csv-filter';

describe('CsvFilter', () => {
  let component: CsvFilter;
  let fixture: ComponentFixture<CsvFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CsvFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CsvFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
