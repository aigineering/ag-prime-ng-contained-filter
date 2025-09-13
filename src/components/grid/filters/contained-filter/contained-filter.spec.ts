import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainedFilter } from './contained-filter';

describe('ContainedFilter', () => {
  let component: ContainedFilter;
  let fixture: ComponentFixture<ContainedFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContainedFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContainedFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
