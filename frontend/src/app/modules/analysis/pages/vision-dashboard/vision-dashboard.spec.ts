import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisionDashboard } from './vision-dashboard';

describe('VisionDashboard', () => {
  let component: VisionDashboard;
  let fixture: ComponentFixture<VisionDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisionDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(VisionDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
