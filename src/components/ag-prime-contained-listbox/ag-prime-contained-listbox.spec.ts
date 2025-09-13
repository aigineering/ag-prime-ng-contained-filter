import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgPrimeContainedListbox } from './ag-prime-contained-listbox';

describe('AgPrimeContainedListbox', () => {
  let component: AgPrimeContainedListbox;
  let fixture: ComponentFixture<AgPrimeContainedListbox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgPrimeContainedListbox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgPrimeContainedListbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
