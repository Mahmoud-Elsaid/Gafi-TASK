import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditorDetails } from './auditor-details';

describe('AuditorDetails', () => {
  let component: AuditorDetails;
  let fixture: ComponentFixture<AuditorDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AuditorDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuditorDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
