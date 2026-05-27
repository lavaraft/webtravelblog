import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Japan } from './japan';

describe('Japan', () => {
  let component: Japan;
  let fixture: ComponentFixture<Japan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Japan],
    }).compileComponents();

    fixture = TestBed.createComponent(Japan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
