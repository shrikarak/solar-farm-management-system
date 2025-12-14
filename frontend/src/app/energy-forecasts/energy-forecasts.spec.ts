import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnergyForecasts } from './energy-forecasts';

describe('EnergyForecasts', () => {
  let component: EnergyForecasts;
  let fixture: ComponentFixture<EnergyForecasts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnergyForecasts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnergyForecasts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
