import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mygrid } from './mygrid';

describe('Mygrid', () => {
  let component: Mygrid;
  let fixture: ComponentFixture<Mygrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mygrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mygrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
