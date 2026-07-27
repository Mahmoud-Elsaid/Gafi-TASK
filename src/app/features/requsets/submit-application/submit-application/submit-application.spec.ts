import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitApplication } from './submit-application';

describe('SubmitApplication', () => {
  let component: SubmitApplication;
  let fixture: ComponentFixture<SubmitApplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubmitApplication]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmitApplication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
