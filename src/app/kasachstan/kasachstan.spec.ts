import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kasachstan } from './kasachstan';

describe('Kasachstan', () => {
  let component: Kasachstan;
  let fixture: ComponentFixture<Kasachstan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kasachstan],
    }).compileComponents();

    fixture = TestBed.createComponent(Kasachstan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
