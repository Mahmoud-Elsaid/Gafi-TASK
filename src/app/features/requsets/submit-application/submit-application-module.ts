import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SubmitApplicationRoutingModule } from './submit-application-routing.module';
import { AuditorDetails } from './auditor-details/auditor-details';
import { LegalAdvisorDetails } from './legal-advisor-details/legal-advisor-details';
import { SubmitApplication } from './submit-application/submit-application';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AuditorDetails,
    LegalAdvisorDetails,
    SubmitApplication
  ],
  imports: [
    CommonModule,
    SubmitApplicationRoutingModule,
    RouterModule,
    ReactiveFormsModule


  ]
})
export class SubmitApplicationModule { }
