import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegalAdvisorDetails } from './legal-advisor-details';

describe('LegalAdvisorDetails', () => {
  let component: LegalAdvisorDetails;
  let fixture: ComponentFixture<LegalAdvisorDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LegalAdvisorDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LegalAdvisorDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
