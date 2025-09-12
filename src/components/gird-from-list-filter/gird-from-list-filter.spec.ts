import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GirdFromListFilter } from './gird-from-list-filter';

describe('GirdFromListFilter', () => {
  let component: GirdFromListFilter;
  let fixture: ComponentFixture<GirdFromListFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GirdFromListFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GirdFromListFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
