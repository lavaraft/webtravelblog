import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vietnam } from './vietnam';

describe('Vietnam', () => {
  let component: Vietnam;
  let fixture: ComponentFixture<Vietnam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vietnam],
    }).compileComponents();

    fixture = TestBed.createComponent(Vietnam);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
