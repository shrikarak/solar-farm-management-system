import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceSchedules } from './maintenance-schedules';

describe('MaintenanceSchedules', () => {
  let component: MaintenanceSchedules;
  let fixture: ComponentFixture<MaintenanceSchedules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenanceSchedules]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenanceSchedules);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
