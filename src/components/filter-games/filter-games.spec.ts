import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterGames } from './filter-games';

describe('FilterGames', () => {
  let component: FilterGames;
  let fixture: ComponentFixture<FilterGames>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterGames]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterGames);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
